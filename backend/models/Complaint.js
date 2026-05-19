const mongoose = require("mongoose");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ComplaintSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        match: [EMAIL_REGEX, "Invalid email"]
    },
    title: {
        type: String,
        required: [true, "Complaint title is required"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Complaint description is required"],
        trim: true
    },
    category: {
        type: String,
        required: [true, "Complaint category is required"],
        trim: true
    },
    location: {
        type: String,
        required: [true, "Complaint location is required"],
        trim: true
    },
    status: {
        type: String,
        enum: ["Pending", "In Review", "Resolved", "Rejected", "Closed"],
        default: "Pending"
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Low"
    },
    department: {
        type: String,
        default: "General Support Department"
    },
    summary: {
        type: String,
        default: ""
    },
    autoResponse: {
        type: String,
        default: ""
    },
    analysisSource: {
        type: String,
        default: "Heuristic"
    }
}, { timestamps: true });

module.exports = mongoose.model("Complaint", ComplaintSchema);
