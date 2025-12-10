import { Sensor } from "../../interfaces/Sensor";

export class TemperatureSensorA implements Sensor {
	location: string;
	private threshold: number;

	constructor(location: string, threshold: number) {
		this.location = location;
		this.threshold = threshold;
	}

	detect(): string {
		return `[TEMPERATURE SENSOR A] Température anormale détectée dans ${this.location} (seuil: ${this.threshold}°C)`;
	}
}
