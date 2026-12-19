export const catchAsync = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        }
        catch (error) {
            console.log("CatchAsync Error: ", error);
            next(error);
        }
    };
};
//# sourceMappingURL=catchAsync.js.map