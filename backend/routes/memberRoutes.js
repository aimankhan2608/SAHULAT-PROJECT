// // const express = require("express");
// // const router = express.Router();

// // // test route
// // router.get("/test", (req, res) => {
// //   res.send("Member route working ✅");
// // });

// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const User = require("../models/User");

// // Get all registered library users
// router.get("/", async (req, res) => {
//   try {
//     const members = await User.find({ role: "user" })
//       .select("-password");

//     res.status(200).json(members);
//   } catch (error) {
//     console.error("Error fetching members:", error);
//     res.status(500).json({
//       message: "Failed to fetch members",
//     });
//   }
// });

// // Test route
// router.get("/test", (req, res) => {
//   res.send("Member route working");
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Show only normal users in Admin Dashboard Members
router.get("/", async (req, res) => {
  try {
    const members = await User.find({ role: "user" })
      .select("name email role");

    res.json(members);
  } catch (err) {
    console.error("Fetch members error:", err);
    res.status(500).json({
      message: "Unable to fetch members"
    });
  }
});

module.exports = router;