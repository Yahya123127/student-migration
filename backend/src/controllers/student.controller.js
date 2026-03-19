import Student from "../models/Student.js";

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch students",
      error: error.message,
    });
  }
};

export const createStudent = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      averageGrade,
      address,
      department,
    } = req.body;

    const student = await Student.create({
      firstName,
      lastName,
      email,
      averageGrade,
      address,
      department,
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create student",
      error: error.message,
    });
  }
};