"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// Định nghĩa abstract class Job
class Job {
    // Thuộc tính type
    type;
    // Constructor
    constructor(type) {
        if (!type || type.trim() === "") {
            throw new Error("Loại công việc không được để trống");
        }
        this.type = type.trim();
    }
    // Phương thức printType
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
// Lớp ParttimeJob kế thừa từ Job
class ParttimeJob extends Job {
    // Thuộc tính workingHour
    workingHour;
    // Constructor
    constructor(type, workingHour) {
        super(type);
        if (workingHour <= 0) {
            throw new Error("Số giờ làm việc phải là số dương");
        }
        this.workingHour = workingHour;
    }
    // Triển khai phương thức calculateSalary
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
// Lớp FulltimeJob kế thừa từ Job
class FulltimeJob extends Job {
    // Constructor
    constructor(type) {
        super(type);
    }
    // Triển khai phương thức calculateSalary
    calculateSalary() {
        return 10000000;
    }
}
try {
    // Khởi tạo đối tượng ParttimeJob
    const parttime = new ParttimeJob("Bán thời gian-Ca sáng", 50);
    parttime.printType();
    console.log(`Lương: ${parttime.calculateSalary()} VND`);
    // Khởi tạo đối tượng FulltimeJob
    const fulltime = new FulltimeJob("Toàn thời gian-Nhân viên văn phòng");
    fulltime.printType();
    console.log(`Lương: ${fulltime.calculateSalary()} VND`);
}
catch (error) {
    console.error(`Lỗi: ${error.message}`);
}
//# sourceMappingURL=2.js.map