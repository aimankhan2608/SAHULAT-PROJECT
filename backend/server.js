
require("dotenv").config();
require("dns").setDefaultResultOrder("ipv4first");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const authRoutes = require("./routes/authRoutes");


const providerRoutes = require("./routes/providerRoutes");
// ==============================
// MIDDLEWARE
// ==============================

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);

app.use("/api/providers", providerRoutes);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
// ==============================
// SOCKET.IO
// ==============================

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// Make io accessible to future controllers
app.set("io", io);

// ==============================
// STATIC FILES
// ==============================

app.use("/uploads", express.static("uploads"));

// ==============================
// HEALTH CHECK
// ==============================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Sahulat API is running!",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected",
    service: "Sahulat Backend",
  });
});

// ==============================
// DATABASE CONNECTION
// ==============================

async function connectDatabase() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected successfully!");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
}

// ==============================
// START SERVER
// ==============================

const PORT = process.env.PORT || 5000;

server.listen(PORT, async () => {
  console.log(`Sahulat server running on port ${PORT}`);

  await connectDatabase();
});

// ==============================
// DATABASE EVENTS
// ==============================

mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected. Waiting for reconnection...");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB error:", error.message);
});
