import fs from "fs";
import { NotificationObserver } from "../interfaces/NotificationObserver";

export class LogNotification implements NotificationObserver {
    private logFile: string;

    constructor(logFile: string) {
        this.logFile = logFile;
    }

    notify(message: string): void {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        fs.appendFileSync(this.logFile, logEntry);
    }
}
