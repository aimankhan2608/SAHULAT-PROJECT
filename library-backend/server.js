require("dotenv").config();
require('dns').setDefaultResultOrder('ipv4first');

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* =======================
   🔧 MIDDLEWARE (TOP)
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   📁 ROUTES IMPORT
======================= */
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const transactionRoutes = require("./routes/issueRoutes");
const Issue = require("./models/issue");
const User = require("./models/User");
/* =======================
   🚀 ROUTES USE
======================= */
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/transactions", transactionRoutes);
/* =======================
   📁 STATIC (PDF VIEW)
======================= */
app.use("/uploads", express.static("uploads"));

/* =======================
   🧪 TEST ROUTE
======================= */
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

/* =======================
   🗄️ MONGODB CONNECTION
======================= */

async function checkOverdueBooks() {
  try {
    const now = new Date();

    // Find books that are approved, not returned, and overdue
    const overdueUserIds = await Issue.distinct("user", {
      status: "approved",
      returned: false,
      dueDate: { $lt: now }
    });

    if (overdueUserIds.length === 0) {
      return;
    }

    // Block users who have overdue books
    const result = await User.updateMany(
      {
        _id: { $in: overdueUserIds },
        role: "user",
        isBlocked: false
      },
      {
        $set: {
          isBlocked: true,
          blockedReason: "Book overdue"
        }
      }
    );

    if (result.modifiedCount > 0) {
      console.log(
        `Blocked ${result.modifiedCount} user(s) with overdue books`
      );
    }
  } catch (err) {
    console.error("Overdue checker error:", err);
  }
}





// mongoose.connect(
//   "mongodb://aimankhan4868_db_user:26092008@ac-kac11wr-shard-00-00.althg0b.mongodb.net:27017,ac-kac11wr-shard-00-01.althg0b.mongodb.net:27017,ac-kac11wr-shard-00-02.althg0b.mongodb.net:27017/bookproject?ssl=true&replicaSet=atlas-y5f714-shard-0&authSource=admin&retryWrites=true&w=majority"
// )
// // .then(() => console.log("MongoDB Connected ✅"))
// // .catch((err) => console.log(err));



mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");

    checkOverdueBooks();
    setInterval(checkOverdueBooks, 60 * 1000);
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

/* =======================
   ▶️ START SERVER
======================= */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🔥`);
});