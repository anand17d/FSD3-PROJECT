import { Router } from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = Router();

router.get("/", async (_req, res) => {
  const students = await Student.find().sort({ name: 1 });
  res.json({ success: true, data: students });
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid student ID" });
  }

  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }

  return res.json({ success: true, data: student });
});

router.post("/", async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ success: true, data: student });
});

router.put("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid student ID" });
  }

  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }

  return res.json({ success: true, data: student });
});

router.delete("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid student ID" });
  }

  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ success: false, message: "Student not found" });
  }

  return res.json({ success: true, data: student });
});

export default router;