const Complaint = require("../models/Complaint");
const { analyzeComplaint } = require("../utils/analyzeComplaint");

const VALID_STATUSES = [
    "Pending",
    "In Review",
    "Resolved",
    "Rejected",
    "Closed"
];

exports.addComplaint = async (req, res) => {
    try {
        const {
            name,
            email,
            title,
            description,
            category,
            location,
            status
        } = req.body;

        if (!name || !email || !title || !description || !category || !location) {
            return res.status(400).json({
                message: "All complaint fields are required"
            });
        }

        if (status && !VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                message: "Invalid complaint status"
            });
        }

        const analysis = await analyzeComplaint(req.body);

        const complaint = await Complaint.create({
            name,
            email,
            title,
            description,
            category,
            location,
            status: status || "Pending",
            priority: analysis.priority,
            department: analysis.department,
            summary: analysis.summary,
            autoResponse: analysis.autoResponse,
            analysisSource: analysis.analysisSource
        });

        res.status(201).json({
            message: "Complaint stored successfully",
            complaint
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: Object.values(error.errors)
                    .map((item) => item.message)
                    .join(", ")
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

exports.getComplaints = async (req, res) => {
    try {
        const {
            category,
            location,
            status,
            email,
            department,
            priority
        } = req.query;

        const filter = {};

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (status) {
            filter.status = status;
        }

        if (email) {
            filter.email = {
                $regex: email,
                $options: "i"
            };
        }

        if (department) {
            filter.department = {
                $regex: department,
                $options: "i"
            };
        }

        if (priority) {
            filter.priority = priority;
        }

        const complaints = await Complaint.find(filter)
            .sort({ createdAt: -1 });

        res.json(complaints);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        res.json(complaint);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateComplaintStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!status || !VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                message: "Valid complaint status is required"
            });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        res.json({
            message: "Complaint status updated successfully",
            complaint
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.searchComplaintsByLocation = async (req, res) => {
    try {
        const { location } = req.query;

        if (!location) {
            return res.status(400).json({
                message: "Location query is required"
            });
        }

        const complaints = await Complaint.find({
            location: {
                $regex: location,
                $options: "i"
            }
        }).sort({ createdAt: -1 });

        res.json(complaints);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndDelete(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        res.json({
            message: "Complaint removed successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
