
import type { UserStatus } from "../../../../generated/prisma/enums";
import AppError from "../../errorHelpers/appError";
import { prisma } from "../../lib/prisma";
import status from "http-status";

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

  getAllUsers,
  updateUserStatus
};