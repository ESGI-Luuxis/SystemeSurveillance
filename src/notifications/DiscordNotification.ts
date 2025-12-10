import { NotificationObserver } from "../interfaces/NotificationObserver";

export class DiscordNotification implements NotificationObserver {
    private webhookUrl: string | undefined;
    private serverName: string | undefined;
    private avatarUrl: string | undefined;

    constructor(webhookUrl?: string, serverName?: string, avatarUrl?: string) {
        this.webhookUrl = webhookUrl;
        this.serverName = serverName;
        this.avatarUrl = avatarUrl;
    }

    async notify(message: string): Promise<void> {
        if (this.webhookUrl) {
            const response = await fetch(this.webhookUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json", },
                body: JSON.stringify({
                    content: `🚨 ${message}`,
                    username: this.serverName,
                    avatar_url: this.avatarUrl,
                }),
            });

            if (response.ok) console.log(`✅ [DISCORD] Notification envoyée avec succès au serveur ${this.serverName}`);
            else console.error(`❌ [DISCORD] Échec de l'envoi de la notification : ${response.statusText}`);

        } else console.log(`🚨 [DISCORD - ${this.serverName}] ${message}`)
    }
}
