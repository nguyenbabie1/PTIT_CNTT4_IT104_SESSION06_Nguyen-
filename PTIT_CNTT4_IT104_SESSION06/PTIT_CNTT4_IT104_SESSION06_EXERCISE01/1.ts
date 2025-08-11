// Định nghĩa abstract class Shape
abstract class Shape {
    // Thuộc tính name
    protected name: string;

    // Constructor
    constructor(name: string) {
        if (!name || name.trim() === "") {
            throw new Error("Tên hình không được để trống");
        }
        this.name = name.trim();
    }

    // Phương thức getName
    public getName(): string {
        return this.name;
    }

    // Phương thức abstract getSize trả về diện tích
    public abstract getArea(): number;

    // Phương thức abstract printInfo để in thông tin
    public abstract printInfo(): void;
}

// Lớp Rectangle kế thừa từ Shape
class Rectangle extends Shape {
    // Thuộc tính width và height
    private width: number;
    private height: number;

    // Constructor
    constructor(name: string, width: number, height: number) {
        super(name);
        if (width <= 0 || height <= 0) {
            throw new Error("Chiều rộng và chiều cao phải là số dương");
        }
        this.width = width;
        this.height = height;
    }

    // Triển khai phương thức getArea
    public getArea(): number {
        return this.width * this.height;
    }

    // Triển khai phương thức printInfo
    public printInfo(): void {
        console.log(`Kích thước của ${this.getName()}:`);
        console.log(`Chiều rộng: ${this.width}`);
        console.log(`Chiều cao: ${this.height}`);
        console.log(`Diện tích: ${this.getArea()}`);
    }
}

try {
    const rectangle = new Rectangle("Hình chữ nhật 1", 5, 10);
    rectangle.printInfo();

    // Thêm một hình chữ nhật khác
    const rectangle2 = new Rectangle("Hình chữ nhật 2", 3, 7);
    rectangle2.printInfo();
} catch (error) {
    console.error(`Lỗi: ${error.message}`);
}