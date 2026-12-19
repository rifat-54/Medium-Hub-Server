import { BlogStatus } from "../../../generated/prisma/enums.ts";
import type { ICreateBlogPayload, IUpdateBlogPayload } from "./blog.interface.js";
declare const createBlog: (payload: ICreateBlogPayload, userId: string) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const updateBlog: (id: string, payload: IUpdateBlogPayload, userId: string) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const updateStatus: (id: string, blogStatus: BlogStatus) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getAllBlog: () => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    reactions: {
        id: string;
        userId: string;
        blogId: string;
        type: import("../../../generated/prisma/enums.ts").ReactionType;
        createdAt: Date;
        updatedAt: Date;
    }[];
    reactionsCount: any;
    author: {
        email: string;
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
}[] | null>;
declare const getAllBlogForAdmin: () => Promise<({
    author: {
        email: string;
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
})[]>;
declare const getBlogById: (id: string) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    reactionsCount: any;
    author: {
        email: string;
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
    reactions: {
        type: import("../../../generated/prisma/enums.ts").ReactionType;
        userId: string;
    }[];
} | null>;
declare const getBlogBySlug: (slug: string) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    reactions: any;
    author: {
        email: string;
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
} | null>;
declare const deleteBlog: (id: string, userId: string) => Promise<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getMyBlog: (userId: string) => Promise<({
    author: {
        email: string;
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    status: BlogStatus;
    isFeatured: boolean;
    publishedAt: Date | null;
    authorId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
})[]>;
export declare const blogService: {
    createBlog: typeof createBlog;
    updateBlog: typeof updateBlog;
    updateStatus: typeof updateStatus;
    getAllBlog: typeof getAllBlog;
    getBlogById: typeof getBlogById;
    getBlogBySlug: typeof getBlogBySlug;
    deleteBlog: typeof deleteBlog;
    getMyBlog: typeof getMyBlog;
    getAllBlogForAdmin: typeof getAllBlogForAdmin;
};
export {};
//# sourceMappingURL=blog.service.d.ts.map