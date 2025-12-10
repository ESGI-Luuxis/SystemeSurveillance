import { Room } from "./core/Room";
import { CameraA } from "./sensors/brandA/CameraA";
import { TemperatureSensorA } from "./sensors/brandA/TemperatureSensorA";
import { MotionSensorA } from "./sensors/brandA/MotionSensorA";
import { ThermalSensorB } from "./sensors/brandB/ThermalSensorB";
import { ThermalSensorBAdapter } from "./adapters/ThermalSensorBAdapter";
import { EmailNotification } from "./notifications/EmailNotification";
import { LogNotification } from "./notifications/LogNotification";
import { DiscordNotification } from "./notifications/DiscordNotification";

console.log("╔════════════════════════════════════════════════════════╗");
console.log("║   SYSTÈME DE SURVEILLANCE DU BÂTIMENT INTELLIGENT      ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

const salon = new Room("Salon");
const bureau = new Room("Bureau");
const entree = new Room("Entrée");

console.log("\n📍 Création des pièces...");
console.log(`   - ${salon.getName()}`);
console.log(`   - ${bureau.getName()}`);
console.log(`   - ${entree.getName()}`);

console.log("\n Configuration des notifications...\n");

const emailNotif = new EmailNotification("security@building.com");
const logNotif = new LogNotification("surveillance.log");
const discordNotif = new DiscordNotification("https://discord.com/api/webhooks/1448306589835595840/ZMLSf7lMPnwcJHw2OJr7hp6cHoBHMWLIgz62XNNzBzBqHBAPv0FaPRCtCFUaPeoT7jhv", "Sécurité Bâtiment", "https://i.imgur.com/AfFp7pu.png");

salon.addObserver(emailNotif);
salon.addObserver(logNotif);
salon.addObserver(discordNotif);

bureau.addObserver(emailNotif);
bureau.addObserver(logNotif);

entree.addObserver(emailNotif);
entree.addObserver(discordNotif);

console.log(`✅ Notifications configurées pour les 3 pièces`);

console.log("\n🔧 Installation des capteurs...\n");

const cameraSalon = new CameraA("Salon");
const tempSalon = new TemperatureSensorA("Salon", 25);
salon.addSensor(cameraSalon);
salon.addSensor(tempSalon);

const motionBureau = new MotionSensorA("Bureau");
const thermalBureau = new ThermalSensorB("Bureau");
const thermalBureauAdapter = new ThermalSensorBAdapter(thermalBureau);
bureau.addSensor(motionBureau);
bureau.addSensor(thermalBureauAdapter);

const cameraEntree = new CameraA("Entrée");
const motionEntree = new MotionSensorA("Entrée");
const thermalEntree = new ThermalSensorB("Entrée");
const thermalEntreeAdapter = new ThermalSensorBAdapter(thermalEntree);
entree.addSensor(cameraEntree);
entree.addSensor(motionEntree);
entree.addSensor(thermalEntreeAdapter);

console.log("\n\n🎬 SIMULATION DES DÉTECTIONS\n");

(async () => {
    await salon.triggerAllSensors();

    console.log("\n─────────────────────────────────────────\n");

    await bureau.triggerAllSensors();

    console.log("\n─────────────────────────────────────────\n");

    console.log(`\n════════════════════════════════════════`);
    console.log(`   Déclenchement manuel - ${entree.getName()} (Capteur #0)`);
    console.log(`════════════════════════════════════════`);
    await entree.triggerSensor(0);

    console.log("\n\n📊 STATISTIQUES DU SYSTÈME");
    console.log("─────────────────────────────────────────");
    console.log(`${salon.getName()}: ${salon.getSensorCount()} capteur(s), ${salon.getObserverCount()} notification(s)`);
    console.log(`${bureau.getName()}: ${bureau.getSensorCount()} capteur(s), ${bureau.getObserverCount()} notification(s)`);
    console.log(`${entree.getName()}: ${entree.getSensorCount()} capteur(s), ${entree.getObserverCount()} notification(s)`);
    console.log("─────────────────────────────────────────\n");

    console.log("✅ Système de surveillance opérationnel!\n");
})();
