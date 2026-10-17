

const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Issue = require("../models/issue");
const Book = require("../models/book");
const User = require("../models/User");

// USER: SEND ISSUE REQUEST
router.post("/issue", async (req, res) => {
  try {
    const { userId, bookId } = req.body;

    if (
      !mongoose.isValidObjectId(userId) ||
      !mongoose.isValidObjectId(bookId)
    ) {
      return res.status(400).json({
        message: "Invalid userId or bookId"
      });
    }

    const user = await User.findById(userId);

    if (!user || user.role !== "user") {
      return res.status(403).json({
        message: "Only registered users can request books"
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        message: user.blockedReason || "Your account is blocked"
      });
    }

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    if (book.availableQuantity <= 0) {
      return res.status(400).json({
        message: "Book is not available"
      });
    }

    const existing = await Issue.findOne({
      user: userId,
      book: bookId,
      returned: false,
      status: { $in: ["pending", "approved"] }
    });

    if (existing) {
      return res.status(400).json({
        message: "You already requested or issued this book"
      });
    }

    const activeCount = await Issue.countDocuments({
      user: userId,
      returned: false,
      status: { $in: ["pending", "approved"] }
    });

    if (activeCount >= 3) {
      return res.status(400).json({
        message: "Maximum limit is 3 active requests or books"
      });
    }

    const request = await Issue.create({
      user: userId,
      book: bookId,
      status: "pending"
    });

    res.status(201).json({
      message: "Request sent to admin for approval",
      request
    });
  } catch (err) {
    console.error("Issue request error:", err);
    res.status(500).json({
      message: "Unable to send issue request"
    });
  }
});


// ADMIN: VIEW PENDING REQUESTS
router.get("/requests", async (req, res) => {
  try {
    const requests = await Issue.find({
      status: "pending"
    })
      .populate("user", "name email role")
      .populate("book");

    res.json(requests);
  } catch (err) {
    console.error("Fetch requests error:", err);
    res.status(500).json({
      message: "Unable to fetch requests"
    });
  }
});


// ADMIN: APPROVE REQUEST
router.post("/approve/:issueId", async (req, res) => {
  try {
    const { issueId } = req.params;

    if (!mongoose.isValidObjectId(issueId)) {
      return res.status(400).json({
        message: "Invalid request ID"
      });
    }

    const request = await Issue.findById(issueId);

    if (!request || request.status !== "pending") {
      return res.status(404).json({
        message: "Pending request not found"
      });
    }

    const user = await User.findById(request.user);

    if (!user || user.role !== "user") {
      return res.status(400).json({
        message: "User not found"
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        message: user.blockedReason || "User account is blocked"
      });
    }

    const activeCount = await Issue.countDocuments({
      user: user._id,
      returned: false,
      status: "approved"
    });

    if (activeCount >= 3) {
      return res.status(400).json({
        message: "User already has 3 issued books"
      });
    }

    const book = await Book.findById(request.book);

    if (!book || book.availableQuantity <= 0) {
      return res.status(400).json({
        message: "Book is no longer available"
      });
    }

    const issueDate = new Date();
    const dueDate = new Date(issueDate);
    dueDate.setDate(dueDate.getDate() + 14);

    request.status = "approved";
    request.issueDate = issueDate;
    request.dueDate = dueDate;

    book.availableQuantity -= 1;

    await book.save();
    await request.save();

    res.json({
      message: "Request approved. Book issued for 14 days.",
      request
    });
  } catch (err) {
    console.error("Approve request error:", err);
    res.status(500).json({
      message: "Unable to approve request"
    });
  }
});


// ADMIN: REJECT REQUEST
router.post("/reject/:issueId", async (req, res) => {
  try {
    const { issueId } = req.params;

    if (!mongoose.isValidObjectId(issueId)) {
      return res.status(400).json({
        message: "Invalid request ID"
      });
    }

    const request = await Issue.findById(issueId);

    if (!request || request.status !== "pending") {
      return res.status(404).json({
        message: "Pending request not found"
      });
    }

    request.status = "rejected";
    await request.save();

    res.json({
      message: "Issue request rejected"
    });
  } catch (err) {
    console.error("Reject request error:", err);
    res.status(500).json({
      message: "Unable to reject request"
    });
  }
});


// RETURN BOOK
router.post("/return", async (req, res) => {
  try {
    const { issueId } = req.body;

    if (!mongoose.isValidObjectId(issueId)) {
      return res.status(400).json({
        message: "Invalid issueId"
      });
    }

    const issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found"
      });
    }

    if (issue.returned) {
      return res.status(400).json({
        message: "Book already returned"
      });
    }

    if (issue.status === "pending" || issue.status === "rejected") {
      return res.status(400).json({
        message: "This request has not been issued"
      });
    }

    const book = await Book.findById(issue.book);

    if (!book) {
      return res.status(404).json({
        message: "Book record not found"
      });
    }

    issue.returned = true;
    issue.returnDate = new Date();

    book.availableQuantity += 1;

    await book.save();
    await issue.save();

    const overdueRemaining = await Issue.exists({
      user: issue.user,
      status: "approved",
      returned: false,
      dueDate: { $lt: new Date() }
    });

    const user = await User.findById(issue.user);

    if (
      user &&
      user.isBlocked &&
      user.blockedReason === "Book overdue" &&
      !overdueRemaining
    ) {
      user.isBlocked = false;
      user.blockedReason = "";
      await user.save();
    }

    res.json({
      message: "Book returned successfully"
    });
  } catch (err) {
    console.error("Return book error:", err);
    res.status(500).json({
      message: "Unable to return book"
    });
  }
});


// ADMIN: ALL TRANSACTIONS
router.get("/", async (req, res) => {
  try {
    const data = await Issue.find()
      .populate({
        path: "user",
        match: { role: "user" },
        select: "name email role"
      })
      .populate("book");

    res.json(data.filter((item) => item.user !== null));
  } catch (err) {
    console.error("Fetch transactions error:", err);
    res.status(500).json({
      message: "Unable to fetch transactions"
    });
  }
});


// USER: OWN TRANSACTIONS
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        message: "Invalid userId"
      });
    }

    const data = await Issue.find({
      user: userId
    }).populate("book");

    res.json(data);
  } catch (err) {
    console.error("User transactions error:", err);
    res.status(500).json({
      message: "Unable to fetch user transactions"
    });
  }
});

module.exports = router;
