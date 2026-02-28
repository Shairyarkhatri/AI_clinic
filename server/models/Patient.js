import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: { type: Number, min: 0 },
  gender: { type: String, enum: ["male", "female", "other"] },
  phone: { type: String, required: true },
  email: { type: String },
  address: String,
  medicalHistory: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

patientSchema.index({ fullName: 1, phone: 1 });

export const Patient = mongoose.model("Patient", patientSchema);