import status from "http-status";
import AppError from "../../errorHelpers/appError.js";
import type { ICreateCategoryPayload } from "./category.interface.js";
import slugify from "slugify";
import { prisma } from "../../lib/prisma.js";
import { BlogStatus } from "../../../generated/prisma/enums.ts";

const createCategory = async (payload: ICreateCategoryPayload) => {
    const trimmedName = payload.name.trim();

    if (!trimmedName) {
        throw new AppError(status.BAD_REQUEST, 'Category name is required');
    }

    // generate slug
    const slug = slugify(trimmedName, {
        lower: true,
        strict: true,
        trim: true
    })

    if (!slug) {
        throw new AppError(status.BAD_REQUEST, 'Category name is invalid');
    }

    // check if category is exit
    const existCategory = await prisma.category.findFirst({
        where: {
            OR: [
                {
                    name: {
                        equals: trimmedName,
                        mode: "insensitive"
                    }
                },
                {
                    slug: {
                        equals: slug,
                        mode: "insensitive"
                    }
                }
            ]
        }
    })

    if (existCategory) {
        throw new AppError(status.BAD_REQUEST, 'Category is already exit');
    }

    const category = await prisma.category.create({
        data: {
            name: trimmedName,
            slug
        }
    })

    return category;
}

const updateCategory = async (id: string, payload: ICreateCategoryPayload) => {
    const trimmedName = payload.name.trim();

    if (!trimmedName) {
        throw new AppError(status.BAD_REQUEST, 'Category name is required');
    }

    // generate slug
    const slug = slugify(trimmedName, {
        lower: true,
        strict: true,
        trim: true
    })

    if (!slug) {
        throw new AppError(status.BAD_REQUEST, 'Category name is invalid');
    }

    // check if category is exit
    const existCategory = await prisma.category.findUnique({
        where: {
            id
        }
    })

    if (!existCategory) {
        throw new AppError(status.BAD_REQUEST, 'Category is not exit');
    }

    const category = await prisma.category.update({
        where: {
            id
        },
        data: {
            name: trimmedName,
            slug
        }
    })

    return category;
}

const deleteCategory = async (id: string) => {
    const existCategory = await prisma.category.findUnique({
        where: {
            id
        }
    })

    if (!existCategory) {
        throw new AppError(status.BAD_REQUEST, 'Category is not exit');
    }

    const category = await prisma.category.delete({
        where: {
            id
        }
    })

    return category;
}



const getAllCategory = async () => {
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,

      _count: {
        select: {
          blogs: {
            where: {
              status: "PUBLISHED",
            },
          },
        },
      },
    },
  });

  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    blogCount: category._count.blogs,
  }));
};

const getAllCategoriesWithSearchFeature = async (search?: string) => {

    const categories = await prisma.category.findMany({

        ...(search?.trim() && {
            where: {
                OR: [
                    {
                        name: {
                            contains: search.trim(),
                            mode: "insensitive",
                        },
                    },
                    {
                        description: {
                            contains: search.trim(),
                            mode: "insensitive",
                        },
                    },
                ],
            },
        }),

        include: {
            _count: {
                select: {
                    blogs: {
                        where: {
                            status: BlogStatus.PUBLISHED,
                        },
                    },
                },
            },
        },

        orderBy: {
            name: "asc",
        },
    });

    return categories.map((category) => ({
        ...category,
        blogCount: category._count.blogs,
    }));
};


export const categoryService = {
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategory,
    getAllCategoriesWithSearchFeature
};