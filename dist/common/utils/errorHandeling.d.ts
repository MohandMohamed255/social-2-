import type { Request, Response, NextFunction } from 'express';
export declare class AppError extends Error {
    message: any;
    statusCode: number;
    constructor(message: any, statusCode: number);
}
export declare const GlobalErrorHandlng: (err: Error, req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=errorHandeling.d.ts.map