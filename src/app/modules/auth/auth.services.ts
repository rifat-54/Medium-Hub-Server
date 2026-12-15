import status from "http-status";
import AppError from "../../errorHelpers/appError";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { tokenUtils } from "../../utils/cookie";
import type { ILoginUserPayload, IRegisterUserPayload } from "./auth.interface";
import { jwtUtils } from "../../utils/jwt";
import { envVariables } from "../../config/env";
import type { JwtPayload } from "jsonwebtoken";


const getAllUsers = async () => {
  const data = await prisma.user.findMany()

  return data;
}


const registerUser = async (payload: IRegisterUserPayload) => {
  console.log("Registering user...");
  const { email, password, name } = payload;

  const data = await auth.api.signUpEmail({
    body: {
      email,
      password,
      name,
    },
  })

  if (!data.user) {
    throw new Error("User registration failed");
  }

  const access_token = tokenUtils.createAccessToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })

  const refresh_token = tokenUtils.createRefreshToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })

  return {
    ...data,
    access_token,
    refresh_token,
    token: data.token
  }
};

const loginUser = async (payload: ILoginUserPayload) => {
  const { email, password } = payload;

  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });

  if (!data.user) {
    throw new Error("User login failed");
  }

  const access_token = tokenUtils.createAccessToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })

  const refresh_token = tokenUtils.createRefreshToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })



  return {
    ...data,
    access_token,
    refresh_token,
    token: data.token
  };
};


const getNewtoken=async(refreshToken:string,sessionToken:string)=>{

    const isSessionExists=await prisma.session.findUnique({
        where:{
            token:sessionToken
        },
        include:{
            user:true
        }
    })

    if(!isSessionExists){
        throw new AppError(status.UNAUTHORIZED,"Invalid session token")
    }

    const verifiedRefreshToken=jwtUtils.verifyToken(refreshToken,envVariables.REFRESH_TOKEN_SECRET)

    console.log("verifiedRefreshToken: ", verifiedRefreshToken)
    console.log("isSessionExists: ", isSessionExists)

    if(!verifiedRefreshToken.success || verifiedRefreshToken.error){
        throw new AppError(status.UNAUTHORIZED,"Invalid refresh token")
    }

    const data=isSessionExists



    const access_token = tokenUtils.createAccessToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })

  const refresh_token = tokenUtils.createRefreshToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    image: data.user.image,
    emailVerified: data.user.emailVerified,
  })


    const {token}=await prisma.session.update({
        where:{
            token:sessionToken
        },
        data:{
            token:sessionToken,
            expiresAt:new Date(Date.now()+60 * 60  * 24 ),
            updatedAt:new Date()
        }
    })

    return{
        access_token,
        refresh_token,
        token
    }

}



export const authServices = {
  registerUser,
  loginUser,
  getAllUsers,
  getNewtoken
};