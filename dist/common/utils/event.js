import { EventEmitter } from "events";
export const eventEmitter = new EventEmitter();
eventEmitter.on("confirm-email", async (fn) => {
    try {
        await fn();
    }
    catch (error) {
        console.log("confirm-email event failed:", error);
    }
});
//# sourceMappingURL=event.js.map