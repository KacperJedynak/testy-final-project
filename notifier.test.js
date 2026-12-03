const { notifyOverdue } = require('./notifier');

describe('notifyOverdue', () => {
  test('calls emailService.send with correct arguments and resolves', async () => {
    const emailService = {
      send: jest.fn().mockResolvedValue('sent'),
    };
    const book = { title: 'Hobbit', author: 'Tolkien', available: false };

    const result = await notifyOverdue(book, emailService);

    expect(result).toBe('sent');
    expect(emailService.send).toHaveBeenCalledTimes(1);
    expect(emailService.send).toHaveBeenCalledWith('Hobbit', 'Book "Hobbit" is overdue.');
  });

  test('rejects when emailService.send fails', async () => {
    const emailService = {
      send: jest.fn().mockRejectedValue(new Error('SMTP error')),
    };
    const book = { title: 'Hobbit', author: 'Tolkien', available: false };

    await expect(notifyOverdue(book, emailService)).rejects.toThrow('SMTP error');
  });

  test('rejects when book is missing or has no title', async () => {
    const emailService = {
      send: jest.fn(),
    };

    await expect(notifyOverdue(null, emailService)).rejects.toThrow('Book is required');
    await expect(notifyOverdue({}, emailService)).rejects.toThrow('Book is required');
    expect(emailService.send).not.toHaveBeenCalled();
  });
});
