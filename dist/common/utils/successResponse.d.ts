import type { NextFunction, Request, Response } from "express";
export declare const successResponse: (fn: Function) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=successResponse.d.ts.map