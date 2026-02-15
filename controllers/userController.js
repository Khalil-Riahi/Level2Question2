const User = require("../models/User");

exports.getUsers = async (req, res) => {
  try {
    const families = await User.find({ role: "family" });

    res.status(200).json({
      count: families.length,
      families: families
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};