"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Method:là hàm được định nghĩa bên trong,có thân hàm(sử dụng khi biết rõ cách thực thi)
// abstract: là phương thức không có thân hàm,buộc phải có lớp con ghi đè để triển khai(khi muốn tạo 1 khuôn mẫu cho lớp con mà chưa biết cách thực thi cụ thể).
//ví dụ:
class Animal {
    eat() {
        console.log("Eating");
    } // normal method
}
class Dog extends Animal {
    sound() {
        console.log("Woof");
    } // abstract
}
let d = new Dog();
d.sound();
d.eat();
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai03.js.map