"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = status;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
        this.lendedBooks = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`);
        });
    }
    addMember(member) {
        this.members.push(member);
    }
    showMembers() {
        this.members.forEach(member => {
            console.log(`ID: ${member.id}, Name: ${member.name}, Contact: ${member.contact}, Status: ${member.status}`);
        });
    }
    lendBook(memberId, bookId, dueDate) {
        const member = this.members.find(m => m.id === memberId);
        const book = this.books.find(b => b.id === bookId);
        if (member && book) {
            const lendedBook = new LendedBook(memberId, bookId, dueDate);
            this.lendedBooks.push(lendedBook);
            member.lendedBooks.push(bookId);
            book.stock--;
            console.log(`Đã cho mượn sách: ${book.title} cho thành viên: ${member.name}`);
        }
        else {
            console.log("INVALID");
        }
    }
    showLendedBooks() {
        this.lendedBooks.forEach(lended => {
            const member = this.members.find(m => m.id === lended.memberId);
            const book = this.books.find(b => b.id === lended.bookId);
            console.log(`Thành viên: ${member === null || member === void 0 ? void 0 : member.name}, Sách: ${book === null || book === void 0 ? void 0 : book.title}, Ngày trả: ${lended.dueDate}`);
        });
    }
}
const library = new Library();
const book1 = new Book(1, "TypeScript Handbook", "Microsoft", 3, "available");
const book2 = new Book(2, "JavaScript Guide", "Mozilla", 2, "available");
const book3 = new Book(3, "React Documentation", "Facebook", 1, "available");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
const member1 = new Member(1, "Nguyen Van A", "0123456789", "active");
const member2 = new Member(2, "Tran Thi B", "0987654321", "active");
library.addMember(member1);
library.addMember(member2);
console.log(" ");
library.showBooks();
console.log(" ");
library.showMembers();
console.log(" ");
library.lendBook(1, 1, "2025-09-01");
library.lendBook(2, 1, "2025-09-02");
library.lendBook(1, 3, "2025-09-03");
library.lendBook(2, 3, "2025-09-04");
console.log(" ");
library.showBooks();
console.log(" ");
library.showLendedBooks();
//# sourceMappingURL=PTIT_CNTT1_Session06_Bai08.js.map