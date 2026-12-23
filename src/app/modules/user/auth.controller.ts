import type { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync.js";
import { sendResponse } from "../../shared/sendResponse.js";
import { userServices } from "./auth.services.js";
import type { UserRole } from "../../../generated/prisma/enums.ts";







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

const getMe = catchAsync(
  async (req: Request, res: Response) => {
    const email = req.user?.email;

    const result = await userServices.getMe(email)

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "User fetched successfully",
      data: result
    })
  }
)


const getStats = catchAsync(
  async (req: Request, res: Response) => {

    const userId=req.user.id as string
    const role=req.user.role as UserRole

    const result = await userServices.getStats(userId,role)

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Dashboard Stats fetched successfully",
      data: result
    })
  }
)
const getPublicStats = catchAsync(
  async (req: Request, res: Response) => {

    const result = await userServices.getPublicStats()

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Public Stats fetched successfully",
      data: result
    })
  }
)

export const userController = {
  getStats,
 getMe,
  getAllUsers,
  updateUserStatus,
  getPublicStats
} 

