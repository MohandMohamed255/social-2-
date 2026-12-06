import multer from "multer";
import { randomUUID } from "crypto";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { AppError } from "../utils/errorHandeling.js";
export const multerLocal = ({ customPath = "General", customType = [] } = {}) => {
    const fullPath = `uploads/${customPath}`;
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
    }
    // ممكن نخليه يخزن ف ال memory by > multer.memoryStorage()
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, fullPath);
            // destination:tmpdir()
        },
        filename: (req, file, cb) => {
            cb(null, randomUUID() + "_" + file.originalname);
        }
    });
    function fileFilter(req, file, cb) {
        if (customType.length > 0 && !customType.includes(file.mimetype)) {
            cb(new AppError(`invalid file`, 404));
        }
        else {
            cb(null, true);
        }
    }
    const upload = multer({ storage, fileFilter });
    return upload;
};
//# sourceMappingURL=multer.js.map