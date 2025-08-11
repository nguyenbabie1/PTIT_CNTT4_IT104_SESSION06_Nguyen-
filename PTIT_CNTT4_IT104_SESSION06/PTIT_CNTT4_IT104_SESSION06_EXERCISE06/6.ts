interface Student {
    id: number;
    name: string;
}

class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}

// Array to store all students
let allStudents: Student[] = [];

class Classroom {
    private students: Student[] = [];

    showStudents(): void {
        if (this.students.length === 0) {
            console.log("No students in the classroom.");
            return;
        }
        console.log("Students in the classroom:");
        this.students.forEach(student => {
            console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
        });
    }

    addStudent(student: Student): void {
        this.students.push(student);
        console.log(`Added student ${student.getName()} to the classroom.`);
    }

    filterStudent(id: number): Student | undefined {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            console.log(`Found student: ID: ${student.getId()}, Name: ${student.getName()}`);
        } else {
            console.log(`No student found with ID: ${id}`);
        }
        return student;
    }

    addStudentInClass(studentId: number): void {
        const studentIndex = allStudents.findIndex(s => s.getId() === studentId);
        if (studentIndex !== -1) {
            const student = allStudents[studentIndex];
            this.addStudent(student);
            allStudents.splice(studentIndex, 1); // Remove student from allStudents
            console.log(`Student ${student.getName()} removed from all students list.`);
        } else {
            console.log(`No student found with ID: ${studentId} in all students list.`);
        }
    }
}

// Create 6 student instances and add them to allStudents array
const student1 = new Student(1, "Alice");
const student2 = new Student(2, "Bob");
const student3 = new Student(3, "Charlie");
const student4 = new Student(4, "David");
const student5 = new Student(5, "Eve");
const student6 = new Student(6, "Frank");

allStudents.push(student1, student2, student3, student4, student5, student6);

// Create 2 classroom instances
const classroom1 = new Classroom();
const classroom2 = new Classroom();

// Add 3 students to each classroom using addStudentInClass
console.log("Adding students to Classroom 1:");
classroom1.addStudentInClass(1);
classroom1.addStudentInClass(2);
classroom1.addStudentInClass(3);

console.log("\nAdding students to Classroom 2:");
classroom2.addStudentInClass(4);
classroom2.addStudentInClass(5);
classroom2.addStudentInClass(6);

// Show students in each classroom
console.log("\nClassroom 1 students:");
classroom1.showStudents();

console.log("\nClassroom 2 students:");
classroom2.showStudents();

// Test filterStudent
console.log("\nFiltering students:");
classroom1.filterStudent(1);
classroom2.filterStudent(5);
classroom1.filterStudent(7); // Non-existent student