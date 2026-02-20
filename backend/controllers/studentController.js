
import Student from "../models/Student.js";

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE new student
export const createStudent = async (req, res) => {
  try {
    console.log("--> Received POST request with data:", req.body);
    const { name, email, course, allowance, year, age, gpa } = req.body;
    const newStudent = new Student({ name, email, course, allowance, year, age, gpa });
    const savedStudent = await newStudent.save();
    console.log("--> Successfully saved to DB:", savedStudent);
    res.status(201).json(savedStudent);
  } catch (error) {
    console.error("--> Error saving student:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// UPDATE student
export const updateStudent = async (req, res) => {
  try {
    const { name, email, course, allowance, year, age, gpa } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, course, allowance, year, age, gpa },
      { new: true, runValidators: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};