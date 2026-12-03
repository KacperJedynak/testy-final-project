class Library {
  constructor() {
    this.books = [];
  }

  addBook(title, author) {
    if (!title || !author) {
      throw new Error('Title and author are required');
    }
    const exists = this.books.find((b) => b.title === title);
    if (exists) {
      throw new Error('Book already exists');
    }
    const book = { title, author, available: true };
    this.books.push(book);
    return book;
  }

  checkOut(title) {
    if (!title) {
      throw new Error('Title is required');
    }
    const book = this.books.find((b) => b.title === title);
    if (!book) {
      throw new Error('Book not found');
    }
    if (!book.available) {
      throw new Error('Book is already checked out');
    }
    book.available = false;
    return book;
  }

  returnBook(title) {
    if (!title) {
      throw new Error('Title is required');
    }
    const book = this.books.find((b) => b.title === title);
    if (!book) {
      throw new Error('Book not found');
    }
    if (book.available) {
      throw new Error('Book was not checked out');
    }
    book.available = true;
    return book;
  }

  findAvailable() {
    return this.books.filter((b) => b.available);
  }
}

module.exports = Library;
