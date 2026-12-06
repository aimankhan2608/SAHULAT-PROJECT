
const express = require("express");
const router = express.Router();

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

const {
  applyProvider,
  getMyApplication,
  getApplications,
  reviewApplication
} = require("../controllers/providerController");

router.post("/apply", protect, authorize("provider"), applyProvider);
router.get("/my-application", protect, authorize("provider"), getMyApplication);

router.get("/applications", protect, authorize("admin"), getApplications);
router.patch("/applications/:id/review", protect, authorize("admin"), reviewApplication);

module.exports = router;
