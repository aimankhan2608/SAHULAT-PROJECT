
const User = require("../models/User");

// GET ALL PROVIDERS
exports.getProviders = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = { role: "provider" };

    if (status) {
      const allowedStatuses = ["pending", "verified", "rejected"];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid provider status.",
        });
      }

      filter.providerStatus = status;
    }

    const providers = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: providers.length,
      providers,
    });
  } catch (error) {
    console.error("Get providers error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch providers.",
    });
  }
};

// APPROVE OR REJECT A PROVIDER
exports.updateProviderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { providerId } = req.params;

    if (!["verified", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be verified or rejected.",
      });
    }

    const provider = await User.findOne({
      _id: providerId,
      role: "provider",
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found.",
      });
    }

    provider.providerStatus = status;
    await provider.save();

    return res.status(200).json({
      success: true,
      message:
        status === "verified"
          ? "Provider approved successfully."
          : "Provider rejected successfully.",
      provider: {
        id: provider._id,
        name: provider.name,
        email: provider.email,
        phone: provider.phone,
        providerStatus: provider.providerStatus,
      },
    });
  } catch (error) {
    console.error("Update provider status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update provider status.",
    });
  }
};

// GET ALL CUSTOMERS
exports.getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    console.error("Get customers error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch customers.",
    });
  }
};
