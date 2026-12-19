import z from "zod";
export const validateRequest = (schema) => {
    return async (req, res, next) => {
        if (req.body.data) {
            req.body = JSON.parse(req.body.data);
        }
        const safeParseResult = schema.safeParse(req.body);
        if (!safeParseResult.success) {
            next(new Error("Validation error"));
            return;
        }
        req.body = safeParseResult.data;
        next();
    };
};
//# sourceMappingURL=validateRequest.js.map