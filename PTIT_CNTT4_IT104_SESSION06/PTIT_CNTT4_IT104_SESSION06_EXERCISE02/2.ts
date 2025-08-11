// Định nghĩa abstract class Job
abstract class Job {
    // Thuộc tính type
    protected type: string;
    // Constructor
    constructor(type: string) {
        if (!type || type.trim() === "") {
            throw new Error("Loại công việc không được để trống");
        }
        this.type = type.trim();
    }
    // Phương thức printType
    public printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }
    // Phương thức abstract calculateSalary
    public abstract calculateSalary(): number;
}
// Lớp ParttimeJob kế thừa từ Job
class ParttimeJob extends Job {
    // Thuộc tính workingHour
    private workingHour: number;
    // Constructor
    constructor(type: string, workingHour: number) {
        super(type);
        if (workingHour <= 0) {
            throw new Error("Số giờ làm việc phải là số dương");
        }
        this.workingHour = workingHour;
    }
    // Triển khai phương thức calculateSalary
    public calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}
// Lớp FulltimeJob kế thừa từ Job
class FulltimeJob extends Job {
    // Constructor
    constructor(type: string) {
        super(type);
    }
    // Triển khai phương thức calculateSalary
    public calculateSalary(): number {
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

} catch (error) {
    console.error(`Lỗi: ${error.message}`);
}