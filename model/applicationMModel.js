const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    dob: { type: Date },
    gender: { type: String },
    mobile: { type: String },
    bloodGroup: { type: String },
    willingToJoin: { type: String }, // e.g., "Yes/No"
    mode: { type: String }, // Online / Offline
    motherTongue: { type: String },
    nationality: { type: String },
    religion: { type: String },
    community: { type: String },
    email: { type: String, required: true, unique: true },
    fatherName: { type: String },
    motherName: { type: String },
    fatherOccupation: { type: String },
    motherOccupation: { type: String },
    fatherIncome: { type: String },
    motherIncome: { type: String },
    fatherMobile: { type: String },
    motherMobile: { type: String },
    presentAddress: { type: String },
    permanentAddress: { type: String },
    parishName: { type: String },
    parishAddress: { type: String },
    diocese: { type: String },

    // Extra fields you had in earlier schema
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
