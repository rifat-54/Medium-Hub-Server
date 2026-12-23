import type { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync.js";
import { sendResponse } from "../../shared/sendResponse.js";
import { userServices } from "./auth.services.js";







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


const getAdminDashboardStats = catchAsync(
  async (req: Request, res: Response) => {

    const result = await userServices.getAdminDashboardStats()

    sendResponse(res, {
      httpStatusCode: 200,
      success: true,
      message: "Admin Dashboard Stats fetched successfully",
      data: result
    })
  }
)

export const userController = {
  getAdminDashboardStats,
 getMe,
  getAllUsers,
  updateUserStatus
} 

