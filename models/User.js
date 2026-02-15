// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true
//     },

//     nationalID: {
//       type: String,
//       required: true,
//       unique: true,   // No duplicate IDs
//       trim: true
//     },

//     email: {
//       type: String,
//       required: true,
//       unique: true,   // No duplicate emails
//       lowercase: true,
//       trim: true
//     },

//     password: {
//       type: String,
//       required: true
//     },

//     status: {
//       type: String,
//       enum: ["Pending", "Verified", "Rejected"],
//       default: "Pending"
//     },

//     role: {
//       type: String,
//       enum: ["family", "admin"],
//       default: "family"
//     }
//   },
//   {
//     timestamps: true  // Adds createdAt & updatedAt automatically
//   }
// );

// module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    nationalID: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Pending", "Verified", "Rejected"],
      default: "Pending"
    },

    role: {
      type: String,
      enum: ["family", "admin"],
      default: "family"
    },

    preferredMinAge: {
      type: Number
    },

    preferredMaxAge: {
      type: Number
    },

    preferredGender: {
      type: String,
      enum: ["male", "female", "any"],
      default: "any"
    }

  }, // 👈 close schema fields here properly

  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
