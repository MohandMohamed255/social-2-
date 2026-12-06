import multer from "multer";
interface MulterLocalOptions {
    customPath?: string;
    customType?: string[];
}
export declare const multerLocal: ({ customPath, customType }?: MulterLocalOptions) => multer.Multer;
export {};
//# sourceMappingURL=multer.d.ts.map