import type { JWTPayload } from "better-auth";
import type { CookieOptions, Response } from "express";
import { jwtUtils } from "./jwt.js";
import { envVariables } from "../config/env.js";
import type { SignOptions } from "jsonwebtoken";

const isProduction = envVariables.NODE_ENV === "production";

const createAccessToken = (payload: JWTPayload): string => {
    const accessToken = jwtUtils.createToken(payload, envVariables.ACCESS_TOKEN_SECRET, {
        expiresIn: envVariables.ACCESS_TOKEN_EXPIRE_IN
    } as SignOptions
    )
    return accessToken;
}


const createRefreshToken = (payload: JWTPayload): string => {
    // console.log("expire in", envVariables.REFRESH_TOKEN_EXPIRE_IN)
    const refreshToken = jwtUtils.createToken(payload, envVariables.REFRESH_TOKEN_SECRET, {
        expiresIn: envVariables.REFRESH_TOKEN_EXPIRE_IN
    } as SignOptions
    )
    return refreshToken;
}


const setAccessTokenInCookie = (res: Response, token: string) => {
    res.cookie("access_token", token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    })
}

const setRefreshTokenInCookie = (res: Response, token: string) => {
    res.cookie("refresh_token", token, {
        httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    })
}

const setBetterAuthSessionInCookie = (res: Response, token: string) => {
    res.cookie("better-auth.session_token", token, {
        httpOnly: true,
      secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
        path: "/",
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days    
    })
}

const clearCookie=(res:Response,key:string,options:CookieOptions)=>{
    res.clearCookie(key,options)
}

export const tokenUtils = {
    createAccessToken,
    createRefreshToken,
    setAccessTokenInCookie,
    setRefreshTokenInCookie,
    setBetterAuthSessionInCookie,
    clearCookie
}



