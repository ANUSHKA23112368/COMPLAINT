const express = require("express");
const {
    addComplaint,
    getComplaints,
    getComplaintById,
    updateComplaintStatus,
    searchComplaintsByLocation,
    deleteComplaint
} = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", addComplaint);
router.get("/", protect, getComplaints);
router.get("/search", protect, searchComplaintsByLocation);
router.get("/:id", protect, getComplaintById);
router.put("/:id", protect, updateComplaintStatus);
router.delete("/:id", protect, deleteComplaint);

module.exports = router;
