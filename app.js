const express = require('express');
const Library = require('./library');

const app = express();
app.use(express.json());

const library = new Library();

app.get('/books', (req, res) => {
  if (req.query.available && req.query.available !== 'true') {
    return res.status(400).json({ error: 'Invalid query parameter' });
  }
  if (req.query.available === 'true') {
    return res.status(200).json(library.findAvailable());
  }
  res.status(200).json(library.books);
});

app.post('/books', (req, res) => {
  try {
    const { title, author } = req.body;
    const book = library.addBook(title, author);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/books/:title/checkout', (req, res) => {
  try {
    const book = library.checkOut(req.params.title);
    res.status(200).json(book);
  } catch (err) {
    const status = err.message === 'Book not found' ? 404 : 400;
    res.status(status).json({ error: err.message });
  }
});

app.post('/books/:title/return', (req, res) => {
  try {
    const book = library.returnBook(req.params.title);
    res.status(200).json(book);
  } catch (err) {
    const status = err.message === 'Book not found' ? 404 : 400;
    res.status(status).json({ error: err.message });
  }
});

app.library = library;

module.exports = app;
