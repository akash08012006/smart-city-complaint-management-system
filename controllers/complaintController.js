
const Complaint = require("../models/Complaint");

// SUBMIT COMPLAINT
exports.submitComplaint = async (req, res) => {
    try {
        const { category, title, description, location } = req.body;

        if (!category || !title || !description || !location) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const complaint = await Complaint.create({
            complaintId: "CMP" + Date.now(),
            user: req.user.id,
            category,
            title,
            description,
            location
        });

        res.status(201).json({
            message: "Complaint submitted successfully",
            complaint
        });

    } catch (error) {
        res.status(500).json({
            message: "Complaint submission failed",
            error: error.message
        });
    }
};

// TRACK MY COMPLAINTS
exports.getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            message: "Complaints fetched successfully",
            complaints
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch complaints",
            error: error.message
        });
    }
};
