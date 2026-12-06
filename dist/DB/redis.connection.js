import { createClient } from "redis";
export class RedisService {
    redis_client;
    constructor() {
        this.redis_client = createClient({
            url: 'rediss://default:gQAAAAAAA2GcAAIgcDE4MzA2ZWQxYmVmOTQ0ZjAzYjJiMmJjNjc3ZGQ2NDU1OA@destined-raven-221596.upstash.io:6379'
        });
        this.handleEvent();
    }
    handleEvent() {
        this.redis_client.on("error", (error) => {
            console.log(`Redis Error:${error.message}`);
        });
    }
    async connect() {
        await this.redis_client.connect();
        console.log("Redis connected successfully");
    }
    async get(key) {
        return this.redis_client.get(key);
    }
    setValue = async ({ key, value, ttl }) => {
        try {
            const serialized = typeof value === "string" ? value : JSON.stringify(value);
            ttl
                ? await this.redis_client.set(key, serialized, { EX: ttl })
                : await this.redis_client.set(key, serialized);
        }
        catch (error) {
            console.log(error, "\nredis setValue faild");
        }
    };
    update_keyredis = async ({ key, value, ttl }) => {
        try {
            if (!await this.redis_client.exists(key)) {
                return 0;
            }
            ttl
                ? await this.redis_client.set(key, value, { EX: ttl })
                : await this.redis_client.set(key, value);
        }
        catch (error) {
            console.log(error, "\nredis updateValue faild");
        }
    };
    getvalue = async (key) => {
        try {
            const value = await this.redis_client.get(key);
            if (value === null)
                return null;
            try {
                return JSON.parse(value);
            }
            catch {
                return value;
            }
        }
        catch (error) {
            console.log(error, "\nredis get faild");
        }
    };
    ttl = async (key) => {
        try {
            return await this.redis_client.ttl(key);
        }
        catch (error) {
            console.log(error, "\nredis ttl faild");
        }
    };
    exists = async (key) => {
        try {
            return await this.redis_client.exists(key);
        }
        catch (error) {
            console.log(error, "\nredis exists faild");
        }
    };
    expire = async (key, ttl) => {
        try {
            return await this.redis_client.expire(key, ttl);
        }
        catch (error) {
            console.log(error, "\nredis expire faild");
        }
    };
    deleteKey = async (key) => {
        try {
            if (!key?.length)
                return 0;
            return await this.redis_client.del(key);
        }
        catch (error) {
            console.log(error, "\nredis delete faild");
        }
    };
    Keys = async (key) => {
        try {
            return await this.redis_client.keys(`${key}*`);
        }
        catch (error) {
            console.log(error, "\nredis get keys faild");
        }
    };
    incr = async (key) => {
        try {
            return await this.redis_client.incr(key);
        }
        catch (error) {
            console.log(error, "\nredis get keys faild");
        }
    };
    key(userId) {
        return `user:FCM:${userId}`;
    }
    async addFCM({ userId, FCMToken }) {
        return await this.redis_client.sAdd(this.key(userId), FCMToken);
    }
    async removeFCM({ userId, FCMToken }) {
        return await this.redis_client.sRem(this.key(userId), FCMToken);
    }
    async getFCMs({ userId }) {
        return await this.redis_client.sMembers(this.key(userId));
    }
    async hasFCMs({ userId }) {
        return await this.redis_client.sCard(this.key(userId));
    }
    async removeFCMUser({ userId }) {
        return await this.redis_client.del(this.key(userId));
    }
}
export default new RedisService();
//# sourceMappingURL=redis.connection.js.map