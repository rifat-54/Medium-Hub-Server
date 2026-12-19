import type { NextFunction, Request, Response } from "express";
import z from "zod";
export declare const validateRequest: (schema: z.ZodObject) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=validateRequest.d.ts.map