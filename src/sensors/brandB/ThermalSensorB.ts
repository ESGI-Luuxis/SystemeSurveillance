export interface ThermalSensorBData {
    sensor: string;
    detection: string;
    date: string;
}

export class ThermalSensorB {
    private position: string;

    constructor(position: string) {
        this.position = position;
    }

    scanHeatSignature(): ThermalSensorBData {
        return {
            sensor: `ThermalSensorB-${this.position}`,
            detection: "thermal",
            date: new Date().toISOString()
        };
    }

    getPosition(): string {
        return this.position;
    }
}
