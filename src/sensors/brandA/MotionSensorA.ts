import { Sensor } from "../../interfaces/Sensor";

export class MotionSensorA implements Sensor {
	location: string;

	constructor(location: string) {
		this.location = location;
	}

	detect(): string {
		return `[MOTION SENSOR A] Mouvement détecté dans ${this.location}`;
	}
}
