async function notifyOverdue(book, emailService) {
  if (!book || !book.title) {
    throw new Error('Book is required');
  }
  const message = `Book "${book.title}" is overdue.`;
  return await emailService.send(book.title, message);
}

module.exports = { notifyOverdue };
