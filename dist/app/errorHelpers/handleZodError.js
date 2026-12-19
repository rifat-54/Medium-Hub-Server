import status from "http-status";
import z, { success } from "zod";
export const handleZodError = (err) => {
    const statusCode = status.BAD_REQUEST;
    const message = "Zod Validation Error";
    const errorSources = [];
    // err.issues.forEach
    console.log("issue zod", err.issues);
    err.issues.forEach((issue) => {
        errorSources.push({
            path: issue.path.join(" => "),
            message: issue.message
        });
    });
    return {
        success: false,
        message,
        errorSources,
        statusCode
    };
};
//# sourceMappingURL=handleZodError.js.map