import { Sensor } from "../../interfaces/Sensor";

export class CameraA implements Sensor {
	location: string;

	constructor(location: string) {
		this.location = location;
	}

	detect(): string {
		return `[CAMERA A] Mouvement détecté dans ${this.location}`;
	}
}
