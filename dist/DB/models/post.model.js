import mongoose, { Types } from "mongoose";
import { AllowComment, Availabilty } from "../../common/enum/post.enum.js";
const PostSchema = new mongoose.Schema({
    content: {
        type: String,
        required: function () {
            return !this?.attachments?.length;
        }
    },
    attachments: [String],
    folderId: { type: String, trim: true },
    createBy: { type: Types.ObjectId, ref: "User" },
    tags: [{ type: Types.ObjectId, ref: "User" }],
    likes: [{ type: Types.ObjectId, ref: "User" }],
    allowComment: { type: String, enum: AllowComment, default: AllowComment.allow },
    availability: { type: String, enum: Availabilty, default: Availabilty.global }
}, {
    timestamps: true,
    strictQuery: true
});
const PostModel = mongoose.models.Post || mongoose.model("Post", PostSchema);
export default PostModel;
//# sourceMappingURL=post.model.js.map