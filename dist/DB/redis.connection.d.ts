import type { Types } from "mongoose";
export declare class RedisService {
    private readonly redis_client;
    constructor();
    handleEvent(): void;
    connect(): Promise<void>;
    get(key: string): Promise<string | null>;
    setValue: ({ key, value, ttl }: {
        key: string;
        value: unknown;
        ttl?: number;
    }) => Promise<void>;
    update_keyredis: ({ key, value, ttl }: {
        key: string;
        value: string | number;
        ttl?: number;
    }) => Promise<0 | undefined>;
    getvalue: (key: string) => Promise<any>;
    ttl: (key: string) => Promise<number | undefined>;
    exists: (key: string) => Promise<number | undefined>;
    expire: (key: string, ttl: number) => Promise<number | undefined>;
    deleteKey: (key: string) => Promise<number | undefined>;
    Keys: (key: string) => Promise<string[] | undefined>;
    incr: (key: string) => Promise<number | undefined>;
    key(userId: Types.ObjectId): string;
    addFCM({ userId, FCMToken }: {
        userId: Types.ObjectId;
        FCMToken: string;
    }): Promise<number>;
    removeFCM({ userId, FCMToken }: {
        userId: Types.ObjectId;
        FCMToken: string;
    }): Promise<number>;
    getFCMs({ userId }: {
        userId: Types.ObjectId;
    }): Promise<string[]>;
    hasFCMs({ userId }: {
        userId: Types.ObjectId;
    }): Promise<number>;
    removeFCMUser({ userId }: {
        userId: Types.ObjectId;
    }): Promise<number>;
}
declare const _default: RedisService;
export default _default;
//# sourceMappingURL=redis.connection.d.ts.map