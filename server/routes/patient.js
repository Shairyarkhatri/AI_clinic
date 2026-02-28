// server/routes/patient.js
import express from "express";
import { Patient } from "../models/Patient.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Receptionist registers new patient
router.post("/", authMiddleware, roleMiddleware("receptionist"), async (req, res) => {
  try {
    const patient = await Patient.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Receptionist updates patient info
router.put("/:id", authMiddleware, roleMiddleware("receptionist"), async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(patient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Doctor/Admin views patients
router.get("/", authMiddleware, roleMiddleware("doctor", "admin"), async (req, res) => {
  try {
    const patients = await Patient.find().populate("createdBy", "name email");
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;