import { NotificationObserver } from "../interfaces/NotificationObserver";

export class EmailNotification implements NotificationObserver {
	private emailAddress: string;

	constructor(emailAddress: string) {
		this.emailAddress = emailAddress;
	}

	notify(message: string): void {
		console.log(`📧 [EMAIL] Envoi d'un email à ${this.emailAddress}`);
		console.log(`   Contenu: ${message}`);
	}
}
