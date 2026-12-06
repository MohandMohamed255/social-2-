import mongoose, {} from "mongoose";
export var FollowStatus;
(function (FollowStatus) {
    FollowStatus["pending"] = "pending";
    FollowStatus["accepted"] = "accepted";
})(FollowStatus || (FollowStatus = {}));
const followSchema = new mongoose.Schema({
    follower: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    following: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: Object.values(FollowStatus), default: FollowStatus.accepted }
}, { timestamps: true });
// يمنع تكرار نفس المتابعة
followSchema.index({ follower: 1, following: 1 }, { unique: true });
const followModel = mongoose.models.Follow || mongoose.model("Follow", followSchema);
export default followModel;
//# sourceMappingURL=follow.model.js.map