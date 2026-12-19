import { catchAsync } from "../../shared/catchAsync.js";
import { sendResponse } from "../../shared/sendResponse.js";
import { userServices } from "./auth.services.js";
const getAllUsers = catchAsync(async (req, res) => {
    const result = await userServices.getAllUsers();
    sendResponse(res, {
        httpStatusCode: 200,
        success: true,
        message: "Users retrieved successfully",
        data: result
    });
});
const updateUserStatus = catchAsync(async (req, res) => {
    const { userId, status } = req.body;
    const ownerId = req.user?.id;
    const result = await userServices.updateUserStatus(userId, status, ownerId);
    sendResponse(res, {
        httpStatusCode: 200,
        success: true,
        message: "User status updated successfully",
        data: result
    });
});
export const userController = {
    getAllUsers,
    updateUserStatus
};
//# sourceMappingURL=auth.controller.js.map