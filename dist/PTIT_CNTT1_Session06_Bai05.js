"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor() {
        this.speed = 0;
    }
    slowDown() {
        this.speed -= 10;
        console.log(`Vehicle speed decreased to ${this.speed}`);
    }
    speedUp() {
        this.speed += 10;
        console.log(`Vehicle speed increased to ${this.speed}`);
    }
    stop() {
        this.speed = 0;
        console.log(`Vehicle stopped`);
    }
}
const vehicle = new Vehicle();
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai05.js.map