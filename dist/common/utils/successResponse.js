export const successResponse = (fn) => {
    return async (req, res, next) => {
        const { data = undefined, status = 200, message = "done" } = await fn(req, res, next);
        if (res.headersSent)
            return;
        return res.status(status).json({
            message,
            data
        });
    };
};
//# sourceMappingURL=successResponse.js.map