
const express = require("express");
const router = express.Router();

const {
    getAllComplaints,
    updateComplaintStatus
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");

// VIEW ALL COMPLAINTS
router.get("/all", authMiddleware, getAllComplaints);

// UPDATE COMPLAINT STATUS
router.put("/update/:id", authMiddleware, updateComplaintStatus);

module.exports = router;
