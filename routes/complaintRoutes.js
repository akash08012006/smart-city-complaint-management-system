
const express = require("express");
const router = express.Router();

const {
    submitComplaint,
    getMyComplaints
} = require("../controllers/complaintController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/submit", authMiddleware, submitComplaint);

router.get("/my-complaints", authMiddleware, getMyComplaints);

module.exports = router;
