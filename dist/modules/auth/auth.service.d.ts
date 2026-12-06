import type { Request, Response, NextFunction } from 'express';
declare class AuthService {
    private readonly _userModel;
    private readonly _followModel;
    private readonly s3Service;
    constructor();
    signUp: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    signin: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    confirmEmail: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    refreshToken: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    fPassword: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    resetPassword: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    getProfile: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    getUserById: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    follow: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    unfollow: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    searchUsers: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    getSuggestions: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    updatePrivacy: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
    uploadFile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    uploadFileURL: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    test: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map