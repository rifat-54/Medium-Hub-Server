
import type { UserStatus } from "../../../generated/prisma/enums.ts";
import AppError from "../../errorHelpers/appError.js";
import { prisma } from "../../lib/prisma.js";
import status from "http-status";


const getMe=async(email:string)=>{
    const user=await prisma.user.findUnique({
      where:{
        email
      }
    })
    if(!user){
      throw new AppError(status.NOT_FOUND,"User not found")
    }
    console.log("Current user => ",user)
    return user;
}

const getAllUsers = async () => {
  const data = await prisma.user.findMany()

  return data;
}


const updateUserStatus = async (userId: string, userStatus: UserStatus, ownerId: string) => {

  if (userId === ownerId) {
    throw new AppError(status.FORBIDDEN, "You cannot update your own status");
  }
  
  const data = await prisma.user.update({
    where: { id: userId },
    data: { status: userStatus }
  })

  return data;
}


export const userServices = {
getMe,
  getAllUsers,
  updateUserStatus
};