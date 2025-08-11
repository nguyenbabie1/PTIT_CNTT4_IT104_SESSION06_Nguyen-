"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// Định nghĩa abstract class Shape
class Shape {
    // Thuộc tính name
    name;
    // Constructor
    constructor(name) {
        if (!name || name.trim() === "") {
            throw new Error("Tên hình không được để trống");
        }
        this.name = name.trim();
    }
    // Phương thức getName
    getName() {
        return this.name;
    }
}
// Lớp Rectangle kế thừa từ Shape
class Rectangle extends Shape {
    // Thuộc tính width và height
    width;
    height;
    // Constructor
    constructor(name, width, height) {
        super(name);
        if (width <= 0 || height <= 0) {
            throw new Error("Chiều rộng và chiều cao phải là số dương");
        }
        this.width = width;
        this.height = height;
    }
    // Triển khai phương thức getArea
    getArea() {
        return this.width * this.height;
    }
    // Triển khai phương thức printInfo
    printInfo() {
        console.log(`Kích thước của ${this.getName()}:`);
        console.log(`Chiều rộng: ${this.width}`);
        console.log(`Chiều cao: ${this.height}`);
        console.log(`Diện tích: ${this.getArea()}`);
    }
}
try {
    const rectangle = new Rectangle("Hình chữ nhật 1", 5, 10);
    rectangle.printInfo();
}
catch (error) {
    console.error(`Lỗi: ${error.message}`);
}
//# sourceMappingURL=1.js.map