import z from "zod";
declare const reactionValidation: {
    reactionZodSchema: z.ZodObject<{
        blogId: z.ZodString;
        type: z.ZodEnum<{
            readonly LIKE: 'LIKE';
            readonly DISLIKE: 'DISLIKE';
            readonly NONE: 'NONE';
        }>;
    }, z.core.$strip>;
};
export default reactionValidation;
//# sourceMappingURL=reaction.validation.d.ts.map