import { Sensor } from "../interfaces/Sensor";
import { ThermalSensorB } from "../sensors/brandB/ThermalSensorB";

export class ThermalSensorBAdapter implements Sensor {
	private thermalSensorB: ThermalSensorB;
	location: string;

	constructor(thermalSensorB: ThermalSensorB) {
		this.thermalSensorB = thermalSensorB;
		this.location = thermalSensorB.getPosition();
	}

	detect(): string {
		const data = this.thermalSensorB.scanHeatSignature();
		return `[THERMAL SENSOR B] Signature thermique détectée - Capteur: ${data.sensor}, Type: ${data.detection}, Date: ${data.date}`;
	}
}
