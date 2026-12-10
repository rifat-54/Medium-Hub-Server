import type { BlogStatus } from "../../../../generated/prisma/enums";

export interface ICreateBlogPayload {
    title: string;
    content: string;
    categoryId: string;
    coverImage?: string;
    status?: BlogStatus
    excerpt?: string
}

export interface IUpdateBlogPayload {
    id: string;
    title?: string;
    content?: string;
    categoryId?: string;
    coverImage?: string;
    status?: BlogStatus,
    excerpt?: string
}