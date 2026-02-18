const Book = require("../models/Book");
const Issue = require("../models/issue");
// ADD BOOK (Admin)
exports.addBook = async (req, res) => {
  try {
    const { title, author, category, totalCopies } = req.body;

    if (!title || !author || !totalCopies) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const book = await Book.create({
      title,
      author,
      category,
      totalCopies,
      availableCopies: totalCopies
    });

    res.status(201).json({
      message: "Book Added Successfully",
      book
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKS
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndUpdate(id, req.body, { new: true });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book updated", book });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.issueBook = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);

    if (!book || book.availableCopies <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    book.availableCopies -= 1;
    await book.save();

    const issue = await Issue.create({
      user: req.user.id,
      book: bookId
    });

    res.json({ message: "Book Issued", issue });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { issueId } = req.body;

    const issue = await Issue.findById(issueId).populate("book");

    if (!issue) {
      return res.status(404).json({ message: "Issue record not found" });
    }

    const today = new Date();
    const diffDays = Math.floor(
      (today - issue.issueDate) / (1000 * 60 * 60 * 24)
    );

    let fine = 0;
    if (diffDays > 7) {
      fine = (diffDays - 7) * 10;
    }

    issue.returnDate = today;
    issue.fine = fine;
    await issue.save();

    issue.book.availableCopies += 1;
    await issue.book.save();

    res.json({
      message: "Book Returned",
      fine
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

