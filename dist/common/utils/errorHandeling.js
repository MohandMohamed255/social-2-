export class AppError extends Error {
    message;
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
        this.statusCode = statusCode || 500;
    }
}
export const GlobalErrorHandlng = (err, req, res, next) => {
    const statusCode = err["cause"] || 500;
    res.status(statusCode).json({
        message: err.message,
        stack: err.stack,
        statusCode
    });
};
//# sourceMappingURL=errorHandeling.js.map