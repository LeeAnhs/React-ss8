"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return this.width * this.height;
    }
}
const rectangle = new Rectangle("hinh1", 5, 10);
console.log(rectangle.getName());
console.log(rectangle.getSize());
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai01.js.map