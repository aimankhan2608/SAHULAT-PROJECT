
const Provider = require("../models/Provider");
const User = require("../models/User");

// Submit provider application
exports.applyProvider = async (req, res) => {
  try {
    const { fullName, phone, serviceCategory, experience, description } = req.body;

    if (!fullName || !phone || !serviceCategory) {
      return res.status(400).json({
        success: false,
        message: "Full name, phone and service category are required."
      });
    }

    const user = await User.findById(req.user.id);

    if (!user || user.role !== "provider") {
      return res.status(403).json({
        success: false,
        message: "Only provider accounts can apply."
      });
    }

    const existing = await Provider.findOne({ user: user._id });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Provider application already exists.",
        application: existing
      });
    }

    const application = await Provider.create({
      user: user._id,
      fullName,
      phone,
      serviceCategory,
      experience: Number(experience) || 0,
      description
    });

    user.providerStatus = "pending";
    await user.save();

    res.status(201).json({
      success: true,
      message: "Provider application submitted.",
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get logged-in provider application
exports.getMyApplication = async (req, res) => {
  try {
    const application = await Provider.findOne({ user: req.user.id });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "No application found."
      });
    }

    res.json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: view all applications
exports.getApplications = async (req, res) => {
  try {
    const applications = await Provider.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: approve or reject application
exports.reviewApplication = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    if (!["verified", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be verified or rejected."
      });
    }

    const application = await Provider.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    application.status = status;
    application.rejectionReason =
      status === "rejected" ? rejectionReason || "Application rejected." : "";
    application.reviewedBy = req.user.id;
    application.reviewedAt = new Date();

    await application.save();

    await User.findByIdAndUpdate(application.user, {
      providerStatus: status
    });

    res.json({
      success: true,
      message: `Provider application ${status}.`,
      application
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
