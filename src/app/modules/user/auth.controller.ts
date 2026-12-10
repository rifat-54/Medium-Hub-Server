import type { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { userServices } from "./auth.services";







const getAllUsers = catchAsync(
  async (req: Request, res: Response) => {
    const result = await userServices.getAllUsers()

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Users retrieved successfully",
      data: result
    })
  }
)


const updateUserStatus = catchAsync(
  async (req: Request, res: Response) => {
    const { userId, status } = req.body;

    const ownerId = req.user?.id;

    const result = await userServices.updateUserStatus(userId, status, ownerId)

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "User status updated successfully",
      data: result
    })
  }
)

export const userController = {
 
  getAllUsers,
  updateUserStatus
} 

