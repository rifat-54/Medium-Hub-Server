import { jwtUtils } from "./jwt.js";
import { envVariables } from "../config/env.js";
const createAccessToken = (payload) => {
    const accessToken = jwtUtils.createToken(payload, envVariables.ACCESS_TOKEN_SECRET, {
        expiresIn: envVariables.ACCESS_TOKEN_EXPIRE_IN
    });
    return accessToken;
};
const createRefreshToken = (payload) => {
    // console.log("expire in", envVariables.REFRESH_TOKEN_EXPIRE_IN)
    const refreshToken = jwtUtils.createToken(payload, envVariables.REFRESH_TOKEN_SECRET, {
        expiresIn: envVariables.REFRESH_TOKEN_EXPIRE_IN
    });
    return refreshToken;
};
const setAccessTokenInCookie = (res, token) => {
    res.cookie("access_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    });
};
const setRefreshTokenInCookie = (res, token) => {
    res.cookie("refresh_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    });
};
const setBetterAuthSessionInCookie = (res, token) => {
    res.cookie("better-auth.session_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days    
    });
};
export const tokenUtils = {
    createAccessToken,
    createRefreshToken,
    setAccessTokenInCookie,
    setRefreshTokenInCookie,
    setBetterAuthSessionInCookie,
};
//# sourceMappingURL=cookie.js.map