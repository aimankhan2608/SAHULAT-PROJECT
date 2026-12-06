
const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/authMiddleware");

// All routes below require admin authentication.
router.use(protect, authorize("admin"));

// Provider management
router.get("/providers", adminController.getProviders);
router.patch(
  "/providers/:providerId/status",
  adminController.updateProviderStatus
);

// Customer management
router.get("/customers", adminController.getCustomers);

module.exports = router;
