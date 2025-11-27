const Member = require("../models/Member");

// Add member
exports.addMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update member
exports.updateMember = async (req, res) => {
  try {
    const updated = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ error: "Member not found" });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete member
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member)
      return res.status(404).json({ error: "Member not found" });

    if (member.activeClasses > 0) {
      return res.status(400).json({
        error: "Cannot delete member: Member is still enrolled in active classes."
      });
    }

    await Member.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Member deleted" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};
