import type { JWTPayload } from "better-auth";
import { type SignOptions } from "jsonwebtoken";
declare const createToken: (payload: JWTPayload, secret: string, { expiresIn }: SignOptions) => string;
declare const verifyToken: (token: string, secret: string) => JWTPayload;
declare const decodeToken: (token: string) => JWTPayload | null;
export declare const jwtUtils: {
    createToken: typeof createToken;
    verifyToken: typeof verifyToken;
    decodeToken: typeof decodeToken;
};
export {};
//# sourceMappingURL=jwt.d.ts.map