const Application = require("../model/applicationMModel");

// Create new application
const createApplication = async (req, res) => {
  try {
    const newApp = new Application(req.body);
    await newApp.save();
    res.status(201).json({ message: "Application submitted successfully", data: newApp });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all applications
const getApplications = async (req, res) => {
  try {
    const apps = await Application.find();
    res.status(200).json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single application by ID
const getApplicationById = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: "Application not found" });
    res.status(200).json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
};
