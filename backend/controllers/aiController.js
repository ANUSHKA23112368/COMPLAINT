const Complaint = require("../models/Complaint");
const { analyzeComplaint } = require("../utils/analyzeComplaint");

exports.analyzeComplaintData = async (req, res) => {
    try {
        let complaint = null;
        let payload = req.body;

        if (req.body.complaintId) {
            complaint = await Complaint.findById(req.body.complaintId);

            if (!complaint) {
                return res.status(404).json({
                    message: "Complaint not found"
                });
            }

            payload = complaint.toObject();
        }

        if (!payload.title || !payload.description) {
            return res.status(400).json({
                message: "Complaint title and description are required"
            });
        }

        const analysis = await analyzeComplaint(payload);

        if (complaint) {
            complaint.priority = analysis.priority;
            complaint.department = analysis.department;
            complaint.summary = analysis.summary;
            complaint.autoResponse = analysis.autoResponse;
            complaint.analysisSource = analysis.analysisSource;
            await complaint.save();
        }

        res.json({
            message: "Complaint analyzed successfully",
            analysis,
            complaint
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
