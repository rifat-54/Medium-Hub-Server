import type { BlogStatus } from "../../../generated/prisma/enums.ts";
export interface ICreateBlogPayload {
    title: string;
    content: string;
    categoryId: string;
    coverImage?: string;
    status?: BlogStatus;
    excerpt?: string;
}
export interface IUpdateBlogPayload {
    id: string;
    title?: string;
    content?: string;
    categoryId?: string;
    coverImage?: string;
    status?: BlogStatus;
    excerpt?: string;
}
//# sourceMappingURL=blog.interface.d.ts.map