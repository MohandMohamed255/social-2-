import mongoose from "mongoose";
import { DB_URI } from "../config/config.service.js";
const Connection_DB = async () => {
    await mongoose.connect(DB_URI, { serverSelectionTimeoutMS: 5000 })
        .then(() => {
        console.log("db connected successfully");
    }).catch((err) => {
        console.log(err, "db connected faild");
    });
};
export default Connection_DB;
//# sourceMappingURL=connectiondb.js.map