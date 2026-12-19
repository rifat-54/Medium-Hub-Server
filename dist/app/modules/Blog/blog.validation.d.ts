import z from "zod";
export declare const blogValidationSchema: {
    createBlogZodSchema: z.ZodObject<{
        title: z.ZodString;
        content: z.ZodString;
        categoryId: z.ZodString;
        coverImage: z.ZodOptional<z.ZodURL>;
        status: z.ZodOptional<z.ZodEnum<{
            readonly DRAFT: 'DRAFT';
            readonly PUBLISHED: 'PUBLISHED';
            readonly ARCHIVED: 'ARCHIVED';
            readonly REJECTED: 'REJECTED';
            readonly BANNED: 'BANNED';
        }>>;
    }, z.core.$strip>;
    updateBlogZodSchema: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        categoryId: z.ZodOptional<z.ZodString>;
        coverImage: z.ZodOptional<z.ZodURL>;
        status: z.ZodOptional<z.ZodEnum<{
            readonly DRAFT: 'DRAFT';
            readonly PUBLISHED: 'PUBLISHED';
            readonly ARCHIVED: 'ARCHIVED';
            readonly REJECTED: 'REJECTED';
            readonly BANNED: 'BANNED';
        }>>;
    }, z.core.$strip>;
    updateBlogStatusZodSchema: z.ZodObject<{
        status: z.ZodEnum<{
            readonly DRAFT: 'DRAFT';
            readonly PUBLISHED: 'PUBLISHED';
            readonly ARCHIVED: 'ARCHIVED';
            readonly REJECTED: 'REJECTED';
            readonly BANNED: 'BANNED';
        }>;
    }, z.core.$strip>;
};
//# sourceMappingURL=blog.validation.d.ts.map