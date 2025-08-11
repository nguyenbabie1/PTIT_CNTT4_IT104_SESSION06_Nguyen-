"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed;
    constructor(initialSpeed = 0) {
        if (initialSpeed < 0) {
            throw new Error("Speed cannot be negative");
        }
        this.speed = initialSpeed;
    }
    speedUp() {
        this.speed += 10;
        console.log(`Speed increased. Current speed: ${this.speed} km/h`);
    }
    slowDown() {
        this.speed = Math.max(0, this.speed - 10);
        console.log(`Speed decreased. Current speed: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Vehicle stopped. Current speed: ${this.speed} km/h`);
    }
    getSpeed() {
        return this.speed;
    }
}
// Create an instance and test the methods
const myVehicle = new Vehicle(20);
console.log(`Initial speed: ${myVehicle.getSpeed()} km/h`);
myVehicle.speedUp();
myVehicle.speedUp();
myVehicle.slowDown();
myVehicle.stop();
class Vehicle {
    speed;
    constructor(initialSpeed = 0) {
        if (initialSpeed < 0) {
            throw new Error("Speed cannot be negative");
        }
        this.speed = initialSpeed;
    }
    speedUp() {
        this.speed += 10;
        console.log(`Speed increased. Current speed: ${this.speed} km/h`);
    }
    slowDown() {
        this.speed = Math.max(0, this.speed - 10);
        console.log(`Speed decreased. Current speed: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Vehicle stopped. Current speed: ${this.speed} km/h`);
    }
    getSpeed() {
        return this.speed;
    }
}
// Create an instance and test the methods
const myVehicle = new Vehicle(20);
console.log(`Initial speed: ${myVehicle.getSpeed()} km/h`);
myVehicle.speedUp();
myVehicle.speedUp();
myVehicle.slowDown();
myVehicle.stop();
//# sourceMappingURL=5.js.map