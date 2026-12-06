import { ObjectCannedACL, PutObjectCommand, S3Client, GetObjectCommand, ListObjectsCommand, DeleteObjectsCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { createReadStream } from "node:fs";
import { AWS_ACCESSIDKEY, AWS_SECERTACCESSIDKEY } from "../../../config/config.service.js";
export class s3Service {
    client;
    constructor() {
        this.client = new S3Client({
            region: "eu-north-1",
            credentials: {
                accessKeyId: AWS_ACCESSIDKEY,
                secretAccessKey: AWS_SECERTACCESSIDKEY
            }
        });
    }
    async uploadLargeFile({ ACL = ObjectCannedACL.private, path = "General", file }) {
        // حجم فايلات كبير 
        const command = new Upload({
            client: this.client,
            params: {
                Bucket: "aws-mohand255-308374654904-eu-north-1-an",
                ACL,
                Key: `social_media_app/${path}/${randomUUID()}___${file.originalname}`,
                Body: createReadStream(file.path),
                ContentType: file.mimetype
            }
        });
        const result = await command.done();
        return result;
    }
    async uploadFiles({ ACL = ObjectCannedACL.private, path = "General", files, isLarge = false }) {
        let keys;
        if (isLarge) {
            keys = await Promise.all(files.map((file) => {
                return this.uploadLargeFile({ file, path, ACL });
            }));
        }
        else {
            keys = await Promise.all(files.map((file) => {
                return this.uploadFile({ file, path, ACL });
            }));
        }
        return keys;
    }
    async uploadFile({ ACL = ObjectCannedACL.private, path = "General", file }) {
        const command = new PutObjectCommand({
            Bucket: "aws-mohand255-308374654904-eu-north-1-an",
            ACL,
            Key: `social_media_app/${path}/${randomUUID()}___${file.originalname}`,
            Body: createReadStream(file.path),
            ContentType: file.mimetype
        });
        await this.client.send(command);
        return command.input.Key;
    }
    async getFile(Key) {
        const command = new GetObjectCommand({
            Key,
            Bucket: "aws-mohand255-308374654904-eu-north-1-an"
        });
        return await this.client.send(command);
    }
    async getFiles(folderName) {
        const command = new ListObjectsCommand({
            Bucket: "aws-mohand255-308374654904-eu-north-1-an",
            Prefix: `social_media_app/${folderName}`
        });
        return await this.client.send(command);
    }
    async deleteFile(Key) {
        const command = new DeleteObjectCommand({
            Key,
            Bucket: "aws-mohand255-308374654904-eu-north-1-an"
        });
        return await this.client.send(command);
    }
    async deleteFiles(Keys) {
        const mappedKeys = Keys.map((k) => {
            return { Key: k };
        });
        const command = new DeleteObjectsCommand({
            Bucket: "aws-mohand255-308374654904-eu-north-1-an",
            Delete: {
                Objects: mappedKeys
            }
        });
        return await this.client.send(command);
    }
    async createPreSignedUrl({ path, ContentType, fileName }) {
        const Key = `social_media_app/${path}/${randomUUID()}__${fileName}`;
        const command = new PutObjectCommand({
            Bucket: "aws-mohand255-308374654904-eu-north-1-an",
            Key,
            ContentType
        });
        const url = await getSignedUrl(this.client, command, { expiresIn: 60 * 5 });
        return { url, Key };
    }
    async getPreSignedUrl({ Key, expiresIn = 60 * 5, download }) {
        const command = new GetObjectCommand({
            Key,
            Bucket: "aws-mohand255-308374654904-eu-north-1-an",
            ResponseContentDisposition: download === "true"
                ? `attachment; filename="${Key.split("/").pop()}"`
                : undefined
        });
        const url = await getSignedUrl(this.client, command, { expiresIn });
        return url;
    }
}
//# sourceMappingURL=s3bucket.service.js.map