const express = require("express");
const { createApplication, getApplications, getApplicationById } = require("../controller/applicationController");
const router = express.Router();

router.post("/application", createApplication);

// Get all
router.get("/application", getApplications);

// Get one by ID
router.get("/application/:id", getApplicationById);
module.exports = router;
