import type { ICreateCategoryPayload } from "./category.interface.js";
declare const createCategory: (payload: ICreateCategoryPayload) => Promise<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const updateCategory: (id: string, payload: ICreateCategoryPayload) => Promise<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const deleteCategory: (id: string) => Promise<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getAllCategory: () => Promise<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}[]>;
export declare const categoryService: {
    createCategory: typeof createCategory;
    updateCategory: typeof updateCategory;
    deleteCategory: typeof deleteCategory;
    getAllCategory: typeof getAllCategory;
};
export {};
//# sourceMappingURL=category.service.d.ts.map