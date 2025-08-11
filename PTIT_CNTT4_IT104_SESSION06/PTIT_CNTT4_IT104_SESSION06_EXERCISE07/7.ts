
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}

// Mảng lưu tất cả học sinh chưa có lớp hoặc đã bị xóa khỏi lớp
let allStudents = [];

class Classroom {
    students = [];

    showStudents() {
        if (this.students.length === 0) {
            console.log("No students in the classroom.");
            return;
        }
        console.log("Students in the classroom:");
        this.students.forEach(student => {
            console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
        });
    }

    addStudent(student) {
        this.students.push(student);
        console.log(`Added student ${student.getName()} to the classroom.`);
    }

    filterStudent(id) {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            console.log(`Found student: ID: ${student.getId()}, Name: ${student.getName()}`);
        } else {
            console.log(`No student found with ID: ${id}`);
        }
        return student;
    }

    addStudentInClass(studentId) {
        const studentIndex = allStudents.findIndex(s => s.getId() === studentId);
        if (studentIndex !== -1) {
            const student = allStudents[studentIndex];
            this.addStudent(student);
            allStudents.splice(studentIndex, 1); // Remove from allStudents
            console.log(`Student ${student.getName()} removed from all students list.`);
        } else {
            console.log(`No student found with ID: ${studentId} in all students list.`);
        }
    }

    // Xóa học sinh khỏi lớp và thêm lại vào allStudents
    removeStudent(studentId) {
        const index = this.students.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            const removedStudent = this.students.splice(index, 1)[0];
            allStudents.push(removedStudent);
            console.log(`Removed student ${removedStudent.getName()} from the classroom and added back to all students list.`);
        } else {
            console.log(`No student found with ID: ${studentId} in this classroom.`);
        }
    }

    // Chỉnh sửa thông tin học sinh trong lớp
    editStudent(studentId, newName) {
        const student = this.students.find(s => s.getId() === studentId);
        if (student) {
            student.setName(newName);
            console.log(`Student ID ${studentId} updated to name: ${newName}`);
        } else {
            console.log(`No student found with ID: ${studentId} in this classroom.`);
        }
    }
}

// -------------------- TEST --------------------
// Tạo 6 học sinh
const student1 = new Student(1, "Alice");
const student2 = new Student(2, "Bob");
const student3 = new Student(3, "Charlie");
const student4 = new Student(4, "David");
const student5 = new Student(5, "Eve");
const student6 = new Student(6, "Frank");

allStudents.push(student1, student2, student3, student4, student5, student6);

// Tạo lớp
const classroom1 = new Classroom();
const classroom2 = new Classroom();

console.log("Adding students to Classroom 1:");
classroom1.addStudentInClass(1);
classroom1.addStudentInClass(2);
classroom1.addStudentInClass(3);

console.log("\nAdding students to Classroom 2:");
classroom2.addStudentInClass(4);
classroom2.addStudentInClass(5);
classroom2.addStudentInClass(6);

console.log("\nClassroom 1 students:");
classroom1.showStudents();
console.log("\nClassroom 2 students:");
classroom2.showStudents();

// Test removeStudent
console.log("\nRemoving student ID 2 from Classroom 1:");
classroom1.removeStudent(2);

// Test editStudent
console.log("\nEditing student ID 1 in Classroom 1:");
classroom1.editStudent(1, "Alice Updated");

// Kiểm tra kết quả
console.log("\nClassroom 1 after changes:");
classroom1.showStudents();
console.log("\nAll students list:");
allStudents.forEach(s => console.log(`ID: ${s.getId()}, Name: ${s.getName()}`));
