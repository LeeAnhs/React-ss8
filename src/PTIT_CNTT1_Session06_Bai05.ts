interface ChangeSpeed {
    speedUp(): void;
    slowDown(): void;
    stop(): void;
}
class Vehicle implements ChangeSpeed {
    private speed: number = 0;

    slowDown(): void {
        this.speed -= 10;
        console.log(`Vehicle speed decreased to ${this.speed}`);
    }

    speedUp(): void {
        this.speed += 10;
        console.log(`Vehicle speed increased to ${this.speed}`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Vehicle stopped`);
    }
}
const vehicle = new Vehicle();
vehicle.speedUp();
vehicle.slowDown();
vehicle.stop();