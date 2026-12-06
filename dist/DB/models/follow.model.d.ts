import { type Model, type Types } from "mongoose";
export declare enum FollowStatus {
    pending = "pending",
    accepted = "accepted"
}
export interface IFollow {
    follower: Types.ObjectId;
    following: Types.ObjectId;
    status: FollowStatus;
}
declare const followModel: Model<IFollow>;
export default followModel;
//# sourceMappingURL=follow.model.d.ts.map