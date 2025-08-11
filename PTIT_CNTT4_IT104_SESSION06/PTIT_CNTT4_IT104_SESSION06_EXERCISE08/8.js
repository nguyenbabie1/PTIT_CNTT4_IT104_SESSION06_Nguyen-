"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// Lớp Book
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status; // "available", "borrowed", ...
    }
}
// Lớp Member
class Member {
    constructor(id, name, contact, lendedBooks = [], status = "active") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks; // mảng chứa LendedBook
        this.status = status; // "active", "locked", ...
    }
}
// Lớp LendedBook
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate; // dạng chuỗi "YYYY-MM-DD"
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
        console.log(`Đã thêm sách: ${book.title}`);
    }
    // Hiển thị tất cả sách trong thư viện
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện không có sách nào.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`- ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Trạng thái: ${b.status}`);
        });
    }
}
// Tạo thư viện
let myLibrary = new Library();
// Tạo sách
let book1 = new Book(1, "Lập Trình C++", "Nguyễn Văn A", 5, "available");
let book2 = new Book(2, "JavaScript Cơ Bản", "Trần Văn B", 3, "available");
let book3 = new Book(3, "Cơ Sở Dữ Liệu", "Lê Văn C", 2, "available");
// Thêm sách vào thư viện
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
// Hiển thị sách
myLibrary.showBooks();
//# sourceMappingURL=8.js.map