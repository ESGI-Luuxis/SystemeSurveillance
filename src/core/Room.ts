import { Sensor } from "../interfaces/Sensor";
import { NotificationObserver } from "../interfaces/NotificationObserver";

export class Room {
    private name: string;
    private sensors: Sensor[] = [];
    private observers: NotificationObserver[] = [];

    constructor(name: string) {
        this.name = name;
    }

    addSensor(sensor: Sensor): void {
        this.sensors.push(sensor);
        console.log(`✅ Capteur ajouté dans la pièce "${this.name}" (${sensor.location})`);
    }

    addObserver(observer: NotificationObserver): void {
        this.observers.push(observer);
    }

    removeObserver(observer: NotificationObserver): void {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    private async notifyObservers(message: string): Promise<void> {
        console.log(`\n🚨 [ALERTE] ${message}\n`);
        await Promise.all(this.observers.map(observer => observer.notify(message)));
    }

    async triggerAllSensors(): Promise<void> {
        console.log(`\n════════════════════════════════════════`);
        console.log(`   Déclenchement des capteurs - ${this.name}`);
        console.log(`════════════════════════════════════════`);

        for (const sensor of this.sensors) {
            const alertMessage = sensor.detect();
            await this.notifyObservers(alertMessage);
        }
    }

    async triggerSensor(index: number): Promise<void> {
        if (index >= 0 && index < this.sensors.length) {
            const sensor = this.sensors[index];
            const alertMessage = sensor.detect();
            await this.notifyObservers(alertMessage);
        } else {
            console.log(`❌ Aucun capteur trouvé à l'index ${index}`);
        }
    }

    getName(): string {
        return this.name;
    }

    getSensorCount(): number {
        return this.sensors.length;
    }

    getObserverCount(): number {
        return this.observers.length;
    }
}
