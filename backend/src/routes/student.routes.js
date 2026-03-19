import express from "express";
import protect from "../middleware/auth.middleware.js";
import {
  getStudents,
  createStudent,
} from "../controllers/student.controller.js";

const router = express.Router();

router.get("/", protect, getStudents);
router.post("/", protect, createStudent);

export default router;