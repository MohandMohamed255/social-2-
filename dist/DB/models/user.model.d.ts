import { type Model } from "mongoose";
import { Types } from "mongoose";
declare enum User_Gender {
    male = "male",
    female = "female"
}
declare enum Role {
    admin = "admin",
    user = "user"
}
export interface IUser {
    fName: string;
    lName: string;
    email: string;
    password: string;
    age: number;
    role?: Role;
    phone: string;
    gender?: User_Gender;
    isConfirmed?: boolean;
    profileImage?: string;
    bio?: string;
    isPrivate?: boolean;
    changeCredentialAt?: Date;
    friends: Types.ObjectId[];
}
declare const userModel: Model<IUser>;
export default userModel;
//# sourceMappingURL=user.model.d.ts.map