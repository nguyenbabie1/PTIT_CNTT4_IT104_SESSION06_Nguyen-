interface ChangeSpeed {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}

class Vehicle implements ChangeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        if (initialSpeed < 0) {
            throw new Error("Speed cannot be negative");
        }
        this.speed = initialSpeed;
    }

    speedUp(): void {
        this.speed += 10;
        console.log(`Speed increased. Current speed: ${this.speed} km/h`);
    }

    slowDown(): void {
        this.speed = Math.max(0, this.speed - 10);
        console.log(`Speed decreased. Current speed: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Vehicle stopped. Current speed: ${this.speed} km/h`);
    }

    getSpeed(): number {
        return this.speed;
    }
}

// Create an instance and test the methods
const myVehicle = new Vehicle(20);
console.log(`Initial speed: ${myVehicle.getSpeed()} km/h`);
myVehicle.speedUp();
myVehicle.speedUp();
myVehicle.slowDown();
myVehicle.stop();interface ChangeSpeed {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}

class Vehicle implements ChangeSpeed {
    private speed: number;

    constructor(initialSpeed: number = 0) {
        if (initialSpeed < 0) {
            throw new Error("Speed cannot be negative");
        }
        this.speed = initialSpeed;
    }

    speedUp(): void {
        this.speed += 10;
        console.log(`Speed increased. Current speed: ${this.speed} km/h`);
    }

    slowDown(): void {
        this.speed = Math.max(0, this.speed - 10);
        console.log(`Speed decreased. Current speed: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Vehicle stopped. Current speed: ${this.speed} km/h`);
    }

    getSpeed(): number {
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