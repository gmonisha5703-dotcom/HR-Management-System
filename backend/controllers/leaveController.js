const Leave = require("../models/Leave");

// Apply Leave
exports.applyLeave = async (req, res) => {
    try {
        const leave = await Leave.create(req.body);

        res.status(201).json({
            message: "Leave application submitted successfully",
            leave
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get All Leaves
exports.getLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate("employeeId", "firstName lastName email")
            .sort({ createdAt: -1 });

        res.status(200).json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Leave Status
exports.updateLeaveStatus = async (req, res) => {
    try {
        const leave = await Leave.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!leave) {
            return res.status(404).json({ message: "Leave not found" });
        }

        res.status(200).json({
            message: "Leave status updated successfully",
            leave
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
