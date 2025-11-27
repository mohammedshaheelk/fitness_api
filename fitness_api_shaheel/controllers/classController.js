const Class = require("../models/Class");

// Add class
exports.addClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (err) {
    // Handle duplicate key (unique name) errors from MongoDB
    if ((err.code && err.code === 11000) || err.name === "MongoServerError") {
      return res.status(409).json({
        error: "Class with this name already exists",
        details: err.keyValue || undefined
      });
    }

    // Mongoose validation errors
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }

    res.status(500).json({ error: err.message });
  }
};

// Update class
exports.updateClass = async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ error: "Class not found" });

    res.json(updated);
  } catch (err) {
    // Duplicate key when updating (e.g. changing name to an existing one)
    if ((err.code && err.code === 11000) || err.name === "MongoServerError") {
      return res.status(409).json({
        error: "Class with this name already exists",
        details: err.keyValue || undefined
      });
    }

    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }

    res.status(500).json({ error: err.message });
  }
};

// Delete class
exports.deleteClass = async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.id);

    if (!fitnessClass)
      return res.status(404).json({ error: "Class not found" });

    if (fitnessClass.membersEnrolled > 0) {
      return res.status(400).json({
        error: "Cannot delete class: Members are still enrolled."
      });
    }

    await Class.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Class deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
