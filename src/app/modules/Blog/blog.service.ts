import status from "http-status";
import { BlogStatus } from "../../../generated/prisma/enums.ts";
import AppError from "../../errorHelpers/appError.js";
import { prisma } from "../../lib/prisma.js";
import type { ICreateBlogPayload, IUpdateBlogPayload } from "./blog.interface.js";
import { generateSlugFromTitle } from "./blog.utils.js";
import type { Prisma } from "../../../generated/prisma/client.ts";


// reaction count for blog

const reactionCount=(reactions: any)=>{
    return reactions?.reduce((acc: any,reaction: any)=>{
        if(reaction.type==="LIKE"){
            acc.likes+=1;
        }else if(reaction.type==="DISLIKE"){
            acc.dislikes+=1;
        }
        return acc;
    },{ likes: 0, dislikes: 0 });
}
    
const createBlog = async (payload: ICreateBlogPayload, userId: string) => {
    console.log(payload);

    const category = await prisma.category.findUnique({
        where: {
            id: payload.categoryId
        }
    })

    if (!category) {
        throw new Error("Category not found")
    }

    const slug = await generateSlugFromTitle(payload.title)

    let generatedexcerpt = ""

    if(!payload.excerpt){
        generatedexcerpt= payload.content.length > 150 ?
        payload.content.slice(0, 150).trim() + "..." :
        payload.content.trim() + "..."
    }


    const updateData = {
        ...payload,
        slug,
        excerpt: payload.excerpt || generatedexcerpt,
        authorId: userId,
    }

    console.log("updateData", updateData)

    const data = await prisma.blog.create({
        data: updateData
    })

    return data;

}


const updateBlog = async (id: string, payload: IUpdateBlogPayload, userId: string) => {

    const blog = await prisma.blog.findUnique({
        where: {
            id,
            authorId: userId
        }
    })

    if (!blog) {
        throw new AppError(status.NOT_FOUND, "Blog not found")
    }

    if (blog.status === BlogStatus.BANNED) {
        throw new AppError(status.BAD_REQUEST, "Blog cannot be updated because it is banned")
    }
    if (blog.status === BlogStatus.REJECTED) {
        throw new AppError(status.BAD_REQUEST, "Blog cannot be updated because it is rejected")
    }

    if (payload.status === BlogStatus.REJECTED || payload.status === BlogStatus.BANNED) {
        throw new AppError(status.BAD_REQUEST, "You cannot update blog status to " + payload.status)
    }

    if (payload.categoryId) {
        const category = await prisma.category.findUnique({
            where: {
                id: payload.categoryId
            }
        })
        if (!category) {
            throw new AppError(status.NOT_FOUND, "Category not found")
        }
    }

    let slug = blog.slug;
    let excerpt = blog.excerpt;


    if (payload.title) {
        slug = await generateSlugFromTitle(payload.title)
    }

    if (payload.content) {
        excerpt = payload.content.length > 150 ?
            payload.content.slice(0, 150).trim() + "..."
            : payload.content.trim() + "...";
    }

    const updateData = {
        ...payload,
        excerpt: excerpt,
        slug: slug,
    }

    const data = await prisma.blog.update({
        where: {
            id,
            authorId: userId
        },
        data: updateData
    })

    return data;

}

const updateStatus = async (id: string, blogStatus: BlogStatus) => {
    const blog = await prisma.blog.findUnique({
        where: {
            id
        }
    })

    if (!blog) {
        throw new AppError(status.NOT_FOUND, "Blog not found")
    }

    if (!blogStatus) {
        throw new AppError(status.BAD_REQUEST, "Blog status is required")
    }

    if (blogStatus === blog.status) {
        throw new AppError(status.BAD_REQUEST, "Blog status is already updated with " + blogStatus)
    }


    const data = await prisma.blog.update({
        where: {
            id
        },
        data: {
            status: blogStatus
        }
    })

    return data;
}

// const getAllBlog = async () => {
//     const blog = await prisma.blog.findMany({
//         where: {
//             status: BlogStatus.PUBLISHED
//         },
//         include: {
//             category: true,
//             author: {
//                 select: {
//                     id: true,
//                     name: true,
//                     email: true
//                 }
//             },
//             reactions: true
//         }
//     })

//     if(!blog) return null;

//     const result=blog.map((b)=>{
//         const {reactions,...blogData}=b
//         const reactionsCount=reactionCount(reactions)
//         return {...blogData,reactions, reactionsCount: reactionsCount}
//     })


//     return result;
// }


interface GetAllBlogParams {
    search?: string | undefined;
    categorySlug?: string | undefined;
    page?: number;
    limit?: number;
}

const getAllBlog = async ({
    search,
    page = 1,
    limit = 10,
    categorySlug
}: GetAllBlogParams) => {

    const skip = (page - 1) * limit;

    const where: Prisma.BlogWhereInput = {
        status: BlogStatus.PUBLISHED,

            ...(categorySlug && {
        category: {
            slug: categorySlug,
        },
    }),

        ...(search && {
            OR: [
                {
                    title: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
                {
                    excerpt: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
                {
                    content: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
                {
                    author: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                },
                {
                    category: {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                },
            ],
        }),
    };

    const [blogs, total] = await Promise.all([
        prisma.blog.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                publishedAt: "desc",
            },
            include: {
                category: true,
                author: {
                    select: {
                        id: true,
                        name: true,
                        image: true,
                    },
                },
                reactions: true,
            },
        }),

        prisma.blog.count({ where }),
    ]);

    const result = blogs.map((blog) => {
        const reactionsCount = reactionCount(blog.reactions);

        return {
            ...blog,
            reactionsCount,
        };
    });

    return {
        data: result,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

const getFeaturedBlogs = async () => {
  const blogs = await prisma.blog.findMany({
    where: {
      isFeatured: true,
      status: "PUBLISHED",
    },
    take: 3,
    orderBy: {
      publishedAt: "desc",
    },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      publishedAt: true,

      author: {
        select: {
          name: true,
          image: true,
        },
      },

      category: {
        select: {
          name: true,
        },
      },
    },
  });

  console.log("Feature blog: ",blogs)

  return blogs;
};



// get all blog for admin with all status

const getAllBlogForAdmin = async () => {
    const data = await prisma.blog.findMany({
        include: {
            category: true,
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    })
    return data
}

const getBlogById = async (id: string) => {
    const blog = await prisma.blog.findFirst({
        where: {
            OR: [
                { id },
                { slug: id }
            ]
        },
        include: {
            category: true,
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            reactions: {
                select: {
                    type: true,
                    userId: true
                }
            }
        }
    })

    if(!blog) return null;

    const reactionsCount=reactionCount(blog.reactions);

    return {...blog,
        reactionsCount
    }
}

const getBlogBySlug = async (slug: string) => {
    const blog = await prisma.blog.findUnique({
        where: {
            slug
        },
        include: {
            category: true,
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            reactions: true
        }
    })
    if(!blog) return null;

    const reactionsCount=reactionCount(blog.reactions);


    return {...blog,
        reactions:reactionsCount
    }
}

const deleteBlog = async (id: string, userId: string) => {
    const blog = await prisma.blog.findUnique({
        where: {
            id
        }
    })
    if (!blog) {
        throw new AppError(status.NOT_FOUND, "Blog not found")
    }
    if (blog.authorId !== userId) {
        throw new AppError(status.UNAUTHORIZED, "You are not authorized to delete this blog")
    }

    const deletedBlog = await prisma.blog.delete({
        where: {
            id
        }
    })
    return deletedBlog
}

const getMyBlog = async (userId: string) => {
    const blogs = await prisma.blog.findMany({
        where: {
            authorId: userId
        },
        include: {
            category: true,
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    })
    return blogs
}

export const blogService = {
    createBlog,
    updateBlog,
    updateStatus,
    getAllBlog,
    getBlogById,
    getBlogBySlug,
    deleteBlog,
    getMyBlog,
    getAllBlogForAdmin,
    getFeaturedBlogs
};