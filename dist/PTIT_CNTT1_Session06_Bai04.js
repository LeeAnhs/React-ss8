"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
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
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai04.js.map