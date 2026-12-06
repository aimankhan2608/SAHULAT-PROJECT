

const express = require("express");
const router = express.Router();
const Book = require("../models/book");

// ADD BOOK
router.post("/add", async (req, res) => {
  try {
    console.log("ADD BOOK REQUEST:", req.body);
    const {
      title,
      author,
      category,
      isbn,
      quantity,
      coverImage,
      pdf,
    } = req.body;

    if (!title || !author || quantity === undefined) {
      return res.status(400).json({
        message: "Title, author, and quantity are required",
      });
    }

    const totalQuantity = Number(quantity);

    if (
      !Number.isInteger(totalQuantity) ||
      totalQuantity < 0
    ) {
      return res.status(400).json({
        message: "Quantity must be a non-negative whole number",
      });
    }

    const bookData = {
      title: title.trim(),
      author: author.trim(),
      category,
      quantity: totalQuantity,
      availableQuantity: totalQuantity,
      coverImage,
      pdf,
    };

    if (isbn?.trim()) {
      bookData.isbn = isbn.trim();
    }

    const book = await Book.create(bookData);

    res.status(201).json({
      message: "Book added successfully",
      book,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: "This ISBN already exists",
      });
    }

    res.status(500).json({
      message: err.message,
    });
  }
});

// GET ALL BOOKS
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE BOOK
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
