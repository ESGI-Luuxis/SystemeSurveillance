export interface NotificationObserver {
    notify(message: string): void | Promise<void>;
}
