const User = require('../models/User');

// Fake Criminal Database
const criminalIDs = ["1", "2", "3"];

// exports.signup = async (req, res) => {
//   try {
//     const { name, nationalID, email, password } = req.body;

//     // Basic validation
//     if (!name || !nationalID || !email || !password) {
//       return res.status(400).json({
//         message: "Please provide all required fields"
//       });
//     }

//     // Check if user already exists
//     const existingUser = await User.findOne({
//       $or: [{ email }, { nationalID }]
//     });

//     if (existingUser) {
//       return res.status(400).json({
//         message: "User already exists"
//       });
//     }

//     // Criminal background check
//     let status = "Verified";

//     if (criminalIDs.includes(nationalID)) {
//       status = "Rejected";
//     }

//     // Create user
//     const newUser = await User.create({
//       name,
//       nationalID,
//       email,
//       password,
//       status
//     });

//     res.status(201).json({
//       message: "Signup successful",
//       status: newUser.status
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       message: "Server error"
//     });
//   }
// };

exports.signup = async (req, res) => {
  try {
    const { name, nationalID, email, password, role } = req.body;

    const newUser = await User.create({
      name,
      nationalID,
      email,
      password,
      role
    });

    res.redirect('/login');

  } catch (error) {
    console.error(error);
    res.send("Error creating user");
  }
};



// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(400).json({
//         message: "User not found"
//       });
//     }

//     if (user.password !== password) {
//       return res.status(400).json({
//         message: "Incorrect password"
//       });
//     }

//     res.status(200).json({
//       message: "Login successful",
//       status: user.status,
//       role: user.role
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Server error"
//     });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user || user.password !== password) {
//       return res.send("Invalid email or password");
//     }

//     // Redirect to children page
//     res.redirect(`/children/${user._id}`);

//   } catch (error) {
//     console.error(error);
//     res.send("Server error");
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });

//     if (!user || user.password !== password) {
//       return res.send("Invalid email or password");
//     }

//     // Role-based redirect
//     if (user.role === "admin") {
//       return res.redirect('/admin/add-child');
//     }

//     // Default: family
//     res.redirect(`/children/${user._id}`);

//   } catch (error) {
//     console.error(error);
//     res.send("Server error");
//   }
// };

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.send("User not found");
    }

    if (user.password !== password) {
      return res.send("Incorrect password");
    }

    console.log("User role:", user.role);

    // Role-based redirect
    if (user.role === "admin") {
      return res.redirect("/admin/add-child");
    }

    // Default: family
    return res.redirect(`/children/${user._id}`);

  } catch (error) {
    console.error(error);
    res.send("Server error");
  }
};




exports.getAllFamilies = async (req, res) => {
  try {
    const families = await User.find({ role: "family" }).select("-password");

    res.status(200).json({
      count: families.length,
      families
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

