import { ObjectCannedACL } from "@aws-sdk/client-s3";
export declare class s3Service {
    private readonly client;
    constructor();
    uploadLargeFile({ ACL, path, file }: {
        ACL?: ObjectCannedACL;
        path?: string;
        file: Express.Multer.File;
    }): Promise<import("@aws-sdk/client-s3").CompleteMultipartUploadCommandOutput>;
    uploadFiles({ ACL, path, files, isLarge }: {
        ACL?: ObjectCannedACL;
        path?: string;
        files: Express.Multer.File[];
        isLarge?: boolean;
    }): Promise<import("@aws-sdk/client-s3").CompleteMultipartUploadCommandOutput[] | (string | undefined)[]>;
    uploadFile({ ACL, path, file }: {
        ACL?: ObjectCannedACL;
        path?: string;
        file: Express.Multer.File;
    }): Promise<string | undefined>;
    getFile(Key: string): Promise<import("@aws-sdk/client-s3").GetObjectCommandOutput>;
    getFiles(folderName: string): Promise<import("@aws-sdk/client-s3").ListObjectsCommandOutput>;
    deleteFile(Key: string): Promise<import("@aws-sdk/client-s3").DeleteObjectCommandOutput>;
    deleteFiles(Keys: string[]): Promise<import("@aws-sdk/client-s3").DeleteObjectsCommandOutput>;
    createPreSignedUrl({ path, ContentType, fileName }: {
        path: string;
        ContentType: string;
        fileName: string;
    }): Promise<{
        url: string;
        Key: string;
    }>;
    getPreSignedUrl({ Key, expiresIn, download }: {
        Key: string;
        expiresIn?: number;
        download?: string | undefined;
    }): Promise<string>;
}
//# sourceMappingURL=s3bucket.service.d.ts.map