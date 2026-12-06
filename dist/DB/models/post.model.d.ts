import mongoose, { Types } from "mongoose";
import { AllowComment, Availabilty } from "../../common/enum/post.enum.js";
export interface IPost {
    content: string;
    attachments: string[];
    createBy: Types.ObjectId;
    folderId: string;
    tags: Types.ObjectId[];
    likes: Types.ObjectId[];
    allowComment?: AllowComment;
    availability?: Availabilty;
}
declare const PostModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IPost, {}, {}, {}, mongoose.Document<unknown, {}, IPost, {}, mongoose.DefaultSchemaOptions> & IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default PostModel;
//# sourceMappingURL=post.model.d.ts.map