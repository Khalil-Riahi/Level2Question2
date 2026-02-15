const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    family: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Child",
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);



module.exports = mongoose.model("Application", applicationSchema);
