import { catchAsync } from "../../shared/catchAsync.js";
import { blogService } from "./blog.service.js";
import { sendResponse } from "../../shared/sendResponse.js";
import status from "http-status";
const createBlog = catchAsync(async (req, res) => {
    const result = await blogService.createBlog(req.body, req.user.id);
    sendResponse(res, {
        httpStatusCode: status.CREATED,
        success: true,
        message: "Blog created successfully",
        data: result
    });
});
const updateBlog = catchAsync(async (req, res) => {
    const id = req.params.id;
    const result = await blogService.updateBlog(id, req.body, req.user.id);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blog updated successfully",
        data: result
    });
});
const updateStatus = catchAsync(async (req, res) => {
    const id = req.params.id;
    const blogStatus = req.body.status;
    const result = await blogService.updateStatus(id, blogStatus);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blog status updated successfully",
        data: result
    });
});
const getAllBlog = catchAsync(async (req, res) => {
    const result = await blogService.getAllBlog();
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blogs fetched successfully",
        data: result
    });
});
const getBlogById = catchAsync(async (req, res) => {
    const id = req.params.id;
    const result = await blogService.getBlogById(id);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blog fetched successfully",
        data: result
    });
});
const getBlogBySlug = catchAsync(async (req, res) => {
    const slug = req.params.slug;
    const result = await blogService.getBlogBySlug(slug);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blog fetched successfully",
        data: result
    });
});
const deleteBlog = catchAsync(async (req, res) => {
    const id = req.params.id;
    const result = await blogService.deleteBlog(id, req.user.id);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blog deleted successfully",
        data: result
    });
});
const getMyBlog = catchAsync(async (req, res) => {
    const result = await blogService.getMyBlog(req.user.id);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "My blogs fetched successfully",
        data: result
    });
});
const getAllBlogForAdmin = catchAsync(async (req, res) => {
    const result = await blogService.getAllBlogForAdmin();
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Blogs fetched successfully",
        data: result
    });
});
export const blogController = {
    createBlog,
    updateBlog,
    updateStatus,
    getAllBlog,
    getBlogById,
    getBlogBySlug,
    deleteBlog,
    getMyBlog,
    getAllBlogForAdmin
};
//# sourceMappingURL=blog.controller.js.map