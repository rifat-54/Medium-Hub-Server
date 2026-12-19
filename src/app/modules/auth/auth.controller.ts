import type { Request, Response } from "express";
import { authServices } from "./auth.services.js";
import { tokenUtils } from "../../utils/cookie.js";
import { catchAsync } from "../../shared/catchAsync.js";
import { sendResponse } from "../../shared/sendResponse.js";
import AppError from "../../errorHelpers/appError.js";
import status from "http-status";

const registerUser = catchAsync(
  async (req: Request, res: Response) => {
    console.log("Registering user...");
    const result = await authServices.registerUser(req.body);
    const { access_token, refresh_token, token, ...rest } = result

    tokenUtils.setAccessTokenInCookie(res, access_token)
    tokenUtils.setRefreshTokenInCookie(res, refresh_token)
    tokenUtils.setBetterAuthSessionInCookie(res, token!)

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
  }
)

const loginUser = catchAsync(
  async (req: Request, res: Response) => {

    const result = await authServices.loginUser(req.body)

    const { access_token, refresh_token, token, ...rest } = result

    tokenUtils.setAccessTokenInCookie(res, access_token)
    tokenUtils.setRefreshTokenInCookie(res, refresh_token)
    tokenUtils.setBetterAuthSessionInCookie(res, token)

    console.log("login result: ", result)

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
    })

  }
)


const getAllUsers = catchAsync(
  async (req: Request, res: Response) => {
    const result = await authServices.getAllUsers()

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Users retrieved successfully",
      data: result
    })
  }
)



const getNewtoken=catchAsync(
    async(req:Request,res:Response)=>{
        const refreshToken=req.cookies.refresh_token;
        const betterAuthSessionToken=req.cookies["better-auth.session_token"]

        if(!refreshToken){
            throw new AppError(status.UNAUTHORIZED,"Refresh token is missing")
        }


        const result=await authServices.getNewtoken(refreshToken,betterAuthSessionToken)

        console.log("result from auth controller-> ",result)

        const {access_token,refresh_token,token}=result;

        tokenUtils.setAccessTokenInCookie(res, access_token)
        tokenUtils.setRefreshTokenInCookie(res, refresh_token)
        tokenUtils.setBetterAuthSessionInCookie(res, token)

        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"New token generated Successfully",
            data:result
        })
    }
)

const logOut=catchAsync(
    async(req:Request,res:Response)=>{

        const betterAuthSessionToken=req.cookies["better-auth.session_token"]

        const result=await authServices.logOut(betterAuthSessionToken)

        tokenUtils.clearCookie(res,"access_token",{
            httpOnly:true,
            secure:true,
            sameSite:"none"
        })
        tokenUtils.clearCookie(res,"refresh_token",{
            httpOnly:true,
            secure:true,
            sameSite:"none"
        })
        tokenUtils.clearCookie(res,"better-auth.session_token",{
            httpOnly:true,
            secure:true,
            sameSite:"none"
        })

        sendResponse(res,{
            httpStatusCode:status.OK,
            success:true,
            message:"Successfully Logout",
            data:result
        })
    }
)


export const authController = {
  logOut,
  registerUser,
  loginUser,
  getAllUsers,
  getNewtoken
} 

