const Child = require('../models/Child');
const Application = require('../models/Application');
const User = require('../models/User');


exports.addChild = async (req, res) => {
  try {
    const { name, age, gender, medicalNeeds, personality } = req.body;

    // Basic validation
    if (!name || !age) {
      return res.status(400).json({
        message: "Name and age are required"
      });
    }

    const newChild = await Child.create({
      name,
      age,
      gender,
      medicalNeeds,
      personality
    });

    res.status(201).json({
      message: "Child added successfully",
      child: newChild
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};


exports.getAvailableChildren = async (req, res) => {
  try {
    const children = await Child.find({ status: "available" });

    res.status(200).json({
      count: children.length,
      children: children
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

exports.getAvailableChildren = async (req, res) => {
  try {
    const children = await Child.find({ status: "available" });

    res.status(200).json({
      count: children.length,
      children: children
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

exports.applyForAdoption = async (req, res) => {
  try {
    const { familyId, childId } = req.body;

    // Check if child exists
    const child = await Child.findById(childId);

    if (!child) {
      return res.status(404).json({
        message: "Child not found"
      });
    }

    if (child.status !== "available") {
      return res.status(400).json({
        message: "Child is not available"
      });
    }

    // Create application
    const application = await Application.create({
      family: familyId,
      child: childId
    });

    // Update child status to pending
    child.status = "pending";
    await child.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

exports.approveApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = "approved";
    await application.save();

    // Update child status
    await Child.findByIdAndUpdate(application.child, {
      status: "adopted"
    });

    res.status(200).json({
      message: "Application approved successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.rejectApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = "rejected";
    await application.save();

    // Make child available again
    await Child.findByIdAndUpdate(application.child, {
      status: "available"
    });

    res.status(200).json({
      message: "Application rejected successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("family", "name email")
      .populate("child", "name age status");

    res.status(200).json({
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

exports.matchChildren = async (req, res) => {
  try {
    const { familyId } = req.params;

    const family = await User.findById(familyId);

    if (!family) {
      return res.status(404).json({ message: "Family not found" });
    }

    let query = {
      status: "available",
      age: {
        $gte: family.preferredMinAge || 0,
        $lte: family.preferredMaxAge || 100
      }
    };

    if (family.preferredGender && family.preferredGender !== "any") {
      query.gender = family.preferredGender;
    }

    const matchedChildren = await Child.find(query);

    res.status(200).json({
      family: family.name,
      matches: matchedChildren.length,
      children: matchedChildren
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};