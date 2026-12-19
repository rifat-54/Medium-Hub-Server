import type { Request, Response } from "express";
export declare const blogController: {
    createBlog: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateBlog: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateStatus: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllBlog: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getBlogById: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getBlogBySlug: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    deleteBlog: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getMyBlog: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getAllBlogForAdmin: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=blog.controller.d.ts.map