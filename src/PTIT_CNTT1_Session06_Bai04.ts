interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}

class Circle implements Geometry {
    constructor(private radius: number) {}

    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }

    calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle implements Geometry {
    constructor(private width: number, private height: number) {}

    calculateArea(): number {
        return this.width * this.height;
    }

    calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(5);
const rectangle = new Rectangle(10, 20);
console.log(`circle area: ${circle.calculateArea().toFixed(2)}`);
console.log(`circle perimeter: ${circle.calculatePerimeter().toFixed(2)}`);
console.log(" ");
console.log(`rectangle area: ${rectangle.calculateArea().toFixed(2)}`);
console.log(`rectangle perimeter: ${rectangle.calculatePerimeter().toFixed(2)}`);
