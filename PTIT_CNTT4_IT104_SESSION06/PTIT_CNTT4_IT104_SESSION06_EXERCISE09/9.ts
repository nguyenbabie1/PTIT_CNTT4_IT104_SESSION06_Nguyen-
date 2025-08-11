"use strict";

// Lớp Book
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status; // "available", "borrowed"
    }
}

// Lớp Member
class Member {
    constructor(id, name, contact, lendedBooks = [], status = "active") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks; // mảng chứa LendedBook
        this.status = status; // "active", "blocked"
    }
}

// Lớp LendedBook
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate; // "YYYY-MM-DD"
    }
}

// Lớp Library
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }

    // Thêm sách vào thư viện
    addBook(book) {
        this.books.push(book);
        console.log(` Đã thêm sách: ${book.title}`);
    }

    // Hiển thị tất cả sách
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện không có sách nào.");
            return;
        }
        console.log(" Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`- ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Trạng thái: ${b.status}`);
        });
    }

    // Đăng ký thành viên mới
    registerMember(id, name, contact) {
        let newMember = new Member(id, name, contact);
        this.members.push(newMember);
        console.log(`👤 Đã đăng ký thành viên: ${name}`);
    }

    // Khóa hoặc thay đổi trạng thái thành viên
    blockMember(memberId) {
        let member = this.members.find(m => m.id === memberId);
        if (member) {
            member.status = "blocked";
            console.log(` Thành viên ${member.name} đã bị khóa.`);
        } else {
            console.log(` Không tìm thấy thành viên có ID ${memberId}.`);
        }
    }

    // Hiển thị tất cả thành viên
    showMembers() {
        if (this.members.length === 0) {
            console.log(" Hiện chưa có thành viên nào trong thư viện.");
            return;
        }
        console.log(" Danh sách thành viên:");
        this.members.forEach(m => {
            console.log(`- ID: ${m.id}, Tên: ${m.name}, Liên hệ: ${m.contact}, Trạng thái: ${m.status}`);
        });
    }
}

// ======================
// Chạy thử
// ======================

let myLibrary = new Library();

// Thêm sách
myLibrary.addBook(new Book(1, "Lập Trình C++", "Nguyễn Văn A", 5, "available"));
myLibrary.addBook(new Book(2, "JavaScript Cơ Bản", "Trần Văn B", 3, "available"));

// Hiển thị sách
myLibrary.showBooks();

// Đăng ký thành viên mới
myLibrary.registerMember(101, "Nguyễn Văn D", "0123456789");
myLibrary.registerMember(102, "Trần Thị E", "0987654321");

// Hiển thị thành viên
myLibrary.showMembers();

// Khóa thành viên có ID 101
myLibrary.blockMember(101);

// Hiển thị lại danh sách thành viên
myLibrary.showMembers();
