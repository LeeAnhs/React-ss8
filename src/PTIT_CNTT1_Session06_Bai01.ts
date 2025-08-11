abstract class Shape {
    name: string;
    constructor(name:string) {
        this.name = name;
    }
    getName(): string {
        return this.name;
    }
    abstract getSize(): number | string;
}

class Rectangle extends Shape {
    width: number;
    height: number;
    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): number | string {
        return this.width * this.height;
    }
}
const rectangle = new Rectangle("hinh1", 5, 10);
console.log(rectangle.getName());
console.log(rectangle.getSize());
