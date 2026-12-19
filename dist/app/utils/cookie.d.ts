import type { JWTPayload } from "better-auth";
import type { Response } from "express";
declare const createAccessToken: (payload: JWTPayload) => string;
declare const createRefreshToken: (payload: JWTPayload) => string;
declare const setAccessTokenInCookie: (res: Response, token: string) => void;
declare const setRefreshTokenInCookie: (res: Response, token: string) => void;
declare const setBetterAuthSessionInCookie: (res: Response, token: string) => void;
export declare const tokenUtils: {
    createAccessToken: typeof createAccessToken;
    createRefreshToken: typeof createRefreshToken;
    setAccessTokenInCookie: typeof setAccessTokenInCookie;
    setRefreshTokenInCookie: typeof setRefreshTokenInCookie;
    setBetterAuthSessionInCookie: typeof setBetterAuthSessionInCookie;
};
export {};
//# sourceMappingURL=cookie.d.ts.map