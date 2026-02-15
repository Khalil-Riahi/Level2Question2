const mongoose = require("mongoose");

const childSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    age: {
      type: Number,
      required: true
    },

    gender: {
      type: String,
      enum: ["male", "female"]
    },

    medicalNeeds: {
      type: String
    },

    personality: {
      type: String
    },

   status: {
  type: String,
  enum: ["available", "pending", "adopted"],
  default: "available"
}

  },
  { timestamps: true }
);

module.exports = mongoose.model("Child", childSchema);
