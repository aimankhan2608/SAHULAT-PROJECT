const Book = require("../models/book");
const Member = require("../models/member");
// const Transaction = require("../models/Transaction");

exports.getStats = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const members = await Member.countDocuments();

    const issuedBooks = await Transaction.countDocuments({
      status: "Issued"
    });

    const books = await Book.find();

    const availableBooks = books.reduce(
      (sum, book) => sum + book.availableQuantity,
      0
    );

    res.json({
      totalBooks,
      availableBooks,
      members,
      issuedBooks
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};