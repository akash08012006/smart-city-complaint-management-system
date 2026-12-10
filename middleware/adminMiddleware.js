
const express = require("express");
const router = express.Router();

const {
    getAllComplaints,
    updateComplaintStatus
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// VIEW ALL COMPLAINTS
router.get(
    "/all",
    authMiddleware,
    adminMiddleware,
    getAllComplaints
);

// UPDATE COMPLAINT STATUS
router.put(
    "/update/:id",
    authMiddleware,
    adminMiddleware,
    updateComplaintStatus
);

module.exports = router;
