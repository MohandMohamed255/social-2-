import { type Request, type Response, type NextFunction } from 'express';
declare class PostService {
    private readonly _userModel;
    private readonly _postModel;
    private readonly s3Service;
    constructor();
    createPost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    updatePost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    getPosts: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
    likePost: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: PostService;
export default _default;
//# sourceMappingURL=post.service.d.ts.map