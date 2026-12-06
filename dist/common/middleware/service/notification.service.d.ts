declare class NotificationService {
    private client;
    constructor();
    sendNotification({ token, data }: {
        token: string;
        data: {
            title: string;
            body: string;
        };
    }): Promise<string>;
    sendNotifications({ tokens, data }: {
        tokens: string[];
        data: {
            title: string;
            body: string;
        };
    }): Promise<import("firebase-admin/messaging").BatchResponse>;
}
declare const _default: NotificationService;
export default _default;
//# sourceMappingURL=notification.service.d.ts.map