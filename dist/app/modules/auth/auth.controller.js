import { authServices } from "./auth.services.js";
import { tokenUtils } from "../../utils/cookie.js";
import { catchAsync } from "../../shared/catchAsync.js";
import { sendResponse } from "../../shared/sendResponse.js";
import AppError from "../../errorHelpers/appError.js";
import status from "http-status";
const registerUser = catchAsync(async (req, res) => {
    console.log("Registering user...");
    const result = await authServices.registerUser(req.body);
    const { access_token, refresh_token, token, ...rest } = result;
    tokenUtils.setAccessTokenInCookie(res, access_token);
    tokenUtils.setRefreshTokenInCookie(res, refresh_token);
    tokenUtils.setBetterAuthSessionInCookie(res, token);
    sendResponse(res, {
        httpStatusCode: 201,
        success: true,
        message: "User registered successfully",
        data: {
            token,
            access_token,
            refresh_token,
            ...rest
        }
    });
});
const loginUser = catchAsync(async (req, res) => {
    const result = await authServices.loginUser(req.body);
    const { access_token, refresh_token, token, ...rest } = result;
    tokenUtils.setAccessTokenInCookie(res, access_token);
    tokenUtils.setRefreshTokenInCookie(res, refresh_token);
    tokenUtils.setBetterAuthSessionInCookie(res, token);
    console.log("login result: ", result);
    sendResponse(res, {
        httpStatusCode: 201,
        success: true,
        message: "User logged in successfully",
        data: {
            token,
            access_token,
            refresh_token,
            ...rest
        }
    });
});
const getAllUsers = catchAsync(async (req, res) => {
    const result = await authServices.getAllUsers();
    sendResponse(res, {
        httpStatusCode: 200,
        success: true,
        message: "Users retrieved successfully",
        data: result
    });
});
const getNewtoken = catchAsync(async (req, res) => {
    const refreshToken = req.cookies.refresh_token;
    const betterAuthSessionToken = req.cookies["better-auth.session_token"];
    if (!refreshToken) {
        throw new AppError(status.UNAUTHORIZED, "Refresh token is missing");
    }
    const result = await authServices.getNewtoken(refreshToken, betterAuthSessionToken);
    console.log("result from auth controller-> ", result);
    const { access_token, refresh_token, token } = result;
    tokenUtils.setAccessTokenInCookie(res, access_token);
    tokenUtils.setRefreshTokenInCookie(res, refresh_token);
    tokenUtils.setBetterAuthSessionInCookie(res, token);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "New token generated Successfully",
        data: result
    });
});
export const authController = {
    registerUser,
    loginUser,
    getAllUsers,
    getNewtoken
};
//# sourceMappingURL=auth.controller.js.map