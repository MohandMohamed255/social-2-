import { PORT } from './config/config.service.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from "express-rate-limit";
import authRouter from './modules/auth/auth.controller.js';
import Connection_DB from './DB/connectiondb.js';
import { GlobalErrorHandlng, AppError } from './common/utils/errorHandeling.js';
import RedisService from './DB/redis.connection.js';
import { s3Service } from './common/middleware/service/s3bucket.service.js';
import { pipeline } from "stream/promises";
import notificationService from './common/middleware/service/notification.service.js';
import postRouter from './modules/posts/post.controller.js';
const app = express();
const port = PORT;
const limiter = rateLimit({
    windowMs: 60 * 5 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many requestes "
    }
});
const bootstrap = async () => {
    app.use(express.json());
    app.use(cors(), helmet(), limiter);
    app.get('/', (req, res, next) => {
        // res.send('Hello Hn')
        return res.status(200).json({ message: "welcome on my app 😘 " });
    });
    await Connection_DB();
    await RedisService.connect();
    app.post('/send-notification', async (req, res, next) => {
        // console.log(req.body);
        await notificationService.sendNotification({
            token: req.body.token,
            data: {
                title: "EZ work",
                body: "b3d m3ana"
            }
        });
    });
    app.get("/upload", async (req, res, next) => {
        const { folderName } = req.query;
        const data = await new s3Service().getFiles(folderName);
        res.status(200).json({ data });
    });
    app.get("/delete", async (req, res, next) => {
        const { key } = req.query;
        const data = await new s3Service().deleteFile(key);
        res.status(200).json({ data });
    });
    app.delete("/delete", async (req, res, next) => {
        const { keys } = req.body;
        const data = await new s3Service().deleteFile(keys);
        res.status(200).json({ data });
    });
    app.get("/upload/pre-signed/*path", async (req, res, next) => {
        const { path } = req.params;
        const Key = path.join("/");
        const { download } = req.query;
        const url = await new s3Service().getPreSignedUrl({ Key, download });
        res.status(200).json({ url });
    });
    app.get("/upload/*path", async (req, res, next) => {
        const { path } = req.params;
        const Key = path.join("/");
        const { download } = req.query;
        const result = await new s3Service().getFile(Key);
        const stream = result.Body;
        res.setHeader("Content-type", result.ContentType);
        res.setHeader("cross-origin-resource-policy", "cross-origin");
        if (download && download == "true") {
            res.setHeader("Content-Disposition", `attachment; filename="${path[path.length - 1]}"`);
        }
        await pipeline(stream, res);
    });
    app.use("/auth", authRouter);
    app.use("/posts", postRouter);
    app.use("{/*demo}", (req, res, next) => {
        throw new AppError(`URL :${req.originalUrl} with method ${req.method} not exsist`, 404);
    });
    app.use(GlobalErrorHandlng);
    app.listen(port, () => {
        console.log(`Example app lis on port ${port}`);
    });
};
export default bootstrap;
//# sourceMappingURL=app.bootstrap.js.map