const express = require("express");

const router = express.Router();

const {
    analyzeComplaintData
} = require("../controllers/aiController");

router.post("/analyze", analyzeComplaintData);

module.exports = router;
