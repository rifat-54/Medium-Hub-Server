import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "../../generated/prisma/enums.ts";
import type { JwtPayload } from "jsonwebtoken";
declare global {
    namespace Express {
        interface Request {
            user: JwtPayload;
        }
    }
}
export declare const checkAuth: (...authRole: UserRole[]) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=checkAuth.d.ts.map