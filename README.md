# Système de Surveillance du Bâtiment Intelligent

Système de surveillance intelligent intégrant plusieurs types de capteurs de marques différentes avec un système de notifications paramétrable.

## 🏗️ Architecture

Le projet utilise plusieurs **Design Patterns** :

### 1. **Adapter Pattern**
- Permet d'adapter les capteurs de marque B (API différente) à l'interface commune des capteurs A
- `ThermalSensorBAdapter` : Adapte `ThermalSensorB` pour qu'il soit compatible avec l'interface `Sensor`

### 2. **Observer Pattern**
- Les pièces (`Room`) agissent comme des **Subjects** qui notifient leurs observateurs
- Les notifications (`EmailNotification`, `LogNotification`, `DiscordNotification`) sont des **Observers**
- Lors d'une détection, tous les observateurs enregistrés sont automatiquement notifiés

### 3. **Strategy Pattern** (implicite)
- Chaque type de notification implémente l'interface `NotificationObserver`
- Permet de changer dynamiquement les stratégies de notification

## 📁 Structure du projet

```
src/
├── adapters/
│   └── ThermalSensorBAdapter.ts    # Adapter pour capteur B
├── core/
│   └── Room.ts                      # Gestion des pièces
├── interfaces/
│   ├── NotificationObserver.ts      # Interface pour notifications
│   └── Sensor.ts                    # Interface commune capteurs
├── notifications/
│   ├── DiscordNotification.ts       # Notification Discord
│   ├── EmailNotification.ts         # Notification Email
│   └── LogNotification.ts           # Notification Log
├── sensors/
│   ├── brandA/
│   │   ├── CameraA.ts              # Caméra marque A
│   │   ├── MotionSensorA.ts        # Détecteur mouvement A
│   │   └── TemperatureSensorA.ts   # Capteur température A
│   └── brandB/
│       └── ThermalSensorB.ts       # Capteur thermique B
└── main.ts                          # Point d'entrée et démo
```

## 🚀 Installation

```bash
# Installer les dépendances
npm install
```

## ▶️ Utilisation

```bash
# Compiler le projet
npm run build

# Exécuter le projet compilé
npm start

# Ou directement en mode développement
npm run dev
```

## 📋 Fonctionnalités

### Capteurs Marque A
- **CameraA** : Détection de mouvements visuels
- **TemperatureSensorA** : Détection de températures anormales (avec seuil paramétrable)
- **MotionSensorA** : Détection de mouvements

### Capteurs Marque B
- **ThermalSensorB** : Détection de signatures thermiques (API JSON différente)

### Types de notifications
- **Email** : Envoi simulé d'emails à une adresse configurable
- **Log** : Enregistrement dans un fichier de log (simulé)
- **Discord** : Envoi de messages sur un serveur Discord (simulé)

### Gestion des pièces
- Chaque pièce peut contenir plusieurs capteurs de marques différentes
- Configuration flexible des notifications par pièce
- Déclenchement global ou individuel des capteurs

## 💡 Exemple d'utilisation

```typescript
import { Room } from "./core/Room";
import { CameraA } from "./sensors/brandA/CameraA";
import { ThermalSensorB } from "./sensors/brandB/ThermalSensorB";
import { ThermalSensorBAdapter } from "./adapters/ThermalSensorBAdapter";
import { EmailNotification } from "./notifications/EmailNotification";

// Créer une pièce
const salon = new Room("Salon");

// Ajouter des notifications
salon.addObserver(new EmailNotification("admin@example.com"));

// Ajouter des capteurs de marque A
salon.addSensor(new CameraA("Salon"));

// Ajouter un capteur de marque B avec l'adapter
const thermalSensor = new ThermalSensorB("Salon");
salon.addSensor(new ThermalSensorBAdapter(thermalSensor));

// Déclencher tous les capteurs
salon.triggerAllSensors();
```

## 🎯 Points clés de l'implémentation

1. **Interface commune** : Tous les capteurs implémentent l'interface `Sensor` avec une méthode `detect()`
2. **Adaptabilité** : Les capteurs B sont adaptés pour fonctionner avec l'interface commune
3. **Découplage** : Les pièces ne dépendent pas des implémentations concrètes des capteurs ou notifications
4. **Extensibilité** : Facile d'ajouter de nouveaux types de capteurs ou de notifications
5. **Respect des signatures** : Toutes les signatures imposées sont respectées

## 🔍 Design Patterns appliqués

- ✅ **Adapter** : Intégration de systèmes avec des interfaces différentes
- ✅ **Observer** : Notification automatique de multiples systèmes
- ✅ **Dependency Injection** : Injection des dépendances dans les constructeurs
- ✅ **Interface Segregation** : Interfaces simples et ciblées
