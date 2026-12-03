const request = require('supertest');
const app = require('./app');

describe('Library API', () => {
  beforeEach(() => {
    app.library.books = [];
  });

  test('GET /books returns all books', async () => {
    app.library.addBook('Hobbit', 'Tolkien');
    const res = await request(app).get('/books');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ title: 'Hobbit', author: 'Tolkien', available: true }]);
  });

  test('GET /books?available=true returns only available books', async () => {
    app.library.addBook('Hobbit', 'Tolkien');
    app.library.addBook('Dune', 'Herbert');
    app.library.checkOut('Hobbit');
    const res = await request(app).get('/books?available=true');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([{ title: 'Dune', author: 'Herbert', available: true }]);
  });

  test('GET /books returns 400 for invalid query parameter', async () => {
    const res = await request(app).get('/books?available=invalid');
    expect(res.status).toBe(400);
  });

  test('POST /books adds a new book and returns 201', async () => {
    const res = await request(app)
      .post('/books')
      .send({ title: 'Hobbit', author: 'Tolkien' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ title: 'Hobbit', author: 'Tolkien', available: true });
  });

  test('POST /books returns 400 when data is missing or duplicated', async () => {
    const badRes = await request(app).post('/books').send({});
    expect(badRes.status).toBe(400);

    await request(app).post('/books').send({ title: 'Hobbit', author: 'Tolkien' });
    const dupRes = await request(app).post('/books').send({ title: 'Hobbit', author: 'Tolkien' });
    expect(dupRes.status).toBe(400);
  });

  test('POST /books/:title/checkout checks out an existing book', async () => {
    app.library.addBook('Hobbit', 'Tolkien');
    const res = await request(app).post('/books/Hobbit/checkout');
    expect(res.status).toBe(200);
    expect(res.body.available).toBe(false);
  });

  test('POST /books/:title/checkout returns 404 when book not found and 400 when already checked out', async () => {
    const notFound = await request(app).post('/books/Dune/checkout');
    expect(notFound.status).toBe(404);

    app.library.addBook('Hobbit', 'Tolkien');
    app.library.checkOut('Hobbit');
    const alreadyOut = await request(app).post('/books/Hobbit/checkout');
    expect(alreadyOut.status).toBe(400);
  });

  test('POST /books/:title/return returns a checked-out book', async () => {
    app.library.addBook('Hobbit', 'Tolkien');
    app.library.checkOut('Hobbit');
    const res = await request(app).post('/books/Hobbit/return');
    expect(res.status).toBe(200);
    expect(res.body.available).toBe(true);
  });

  test('POST /books/:title/return returns 404 when book not found and 400 when not checked out', async () => {
    const notFound = await request(app).post('/books/Dune/return');
    expect(notFound.status).toBe(404);

    app.library.addBook('Hobbit', 'Tolkien');
    const notOut = await request(app).post('/books/Hobbit/return');
    expect(notOut.status).toBe(400);
  });
});
