import { catchAsync } from "../../shared/catchAsync.js";
import { reactionService } from "./reaction.service.js";
import { sendResponse } from "../../shared/sendResponse.js";
import status from "http-status";
const createReaction = catchAsync(async (req, res) => {
    const result = await reactionService.createReaction(req.body, req.user.id);
    sendResponse(res, {
        httpStatusCode: status.CREATED,
        success: true,
        message: "Reaction updated successfully",
        data: result
    });
});
export const reactionController = {
    createReaction,
};
//# sourceMappingURL=reaction.controller.js.map