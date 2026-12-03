const Library = require('./library');

describe('Library', () => {
  let library;

  beforeEach(() => {
    library = new Library();
  });

  test('addBook() adds a book with available set to true', () => {
    const book = library.addBook('Hobbit', 'Tolkien');
    expect(book).toEqual({ title: 'Hobbit', author: 'Tolkien', available: true });
    expect(library.books.length).toBe(1);
  });

  test('addBook() throws when title or author is missing', () => {
    expect(() => library.addBook('', 'Tolkien')).toThrow('Title and author are required');
    expect(() => library.addBook('Hobbit', '')).toThrow('Title and author are required');
  });

  test('addBook() throws when adding a duplicate title', () => {
    library.addBook('Hobbit', 'Tolkien');
    expect(() => library.addBook('Hobbit', 'Tolkien')).toThrow('Book already exists');
  });

  test('checkOut() marks an available book as unavailable', () => {
    library.addBook('Hobbit', 'Tolkien');
    const book = library.checkOut('Hobbit');
    expect(book.available).toBe(false);
  });

  test('checkOut() throws when title is empty', () => {
    expect(() => library.checkOut('')).toThrow('Title is required');
  });

  test('checkOut() throws when book does not exist', () => {
    expect(() => library.checkOut('Dune')).toThrow('Book not found');
  });

  test('checkOut() throws when book is already checked out', () => {
    library.addBook('Hobbit', 'Tolkien');
    library.checkOut('Hobbit');
    expect(() => library.checkOut('Hobbit')).toThrow('Book is already checked out');
  });

  test('returnBook() marks a checked-out book as available', () => {
    library.addBook('Hobbit', 'Tolkien');
    library.checkOut('Hobbit');
    const book = library.returnBook('Hobbit');
    expect(book.available).toBe(true);
  });

  test('returnBook() throws when title is empty', () => {
    expect(() => library.returnBook('')).toThrow('Title is required');
  });

  test('returnBook() throws when book does not exist', () => {
    expect(() => library.returnBook('Dune')).toThrow('Book not found');
  });

  test('returnBook() throws when book was never checked out', () => {
    library.addBook('Hobbit', 'Tolkien');
    expect(() => library.returnBook('Hobbit')).toThrow('Book was not checked out');
  });

  test('findAvailable() returns empty array for empty library', () => {
    expect(library.findAvailable()).toEqual([]);
  });

  test('findAvailable() returns only available books', () => {
    library.addBook('Hobbit', 'Tolkien');
    library.addBook('Dune', 'Herbert');
    library.checkOut('Hobbit');
    expect(library.findAvailable()).toEqual([
      { title: 'Dune', author: 'Herbert', available: true },
    ]);
  });
});
