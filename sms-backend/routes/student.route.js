const express = require("express");
const { StudentModel } = require("../models/student.model");
require("dotenv").config();

const jwt = require("jsonwebtoken");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const students = await StudentModel.find();
    res.status(200).send(students);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong" });
  }
});


router.post("/register", async (req, res) => {
  const { email } = req.body;
  try {
    const student = await StudentModel.findOne({ email });
    if (student) {
      return res.send({
        message: "Student already exists",
      });
    }
    let value = new StudentModel(req.body);
    await value.save();
    const data = await StudentModel.findOne({ email });
    return res.send({ data, message: "Registered" });
  } catch (error) {
    res.send( {message : error}  );
  }
});


router.post("/login", async (req, res) => {
  const { studentID, password } = req.body;
  try {
    // Find the student by studentID
    const student = await StudentModel.findOne({ studentID });
    if (!student) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = (password === student.password);
    if (!isPasswordValid) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    // Generate a JWT token
    const token = jwt.sign({ id: student._id, userType: student.userType }, process.env.key, {
      expiresIn: "24h",
    });

    res.status(200).send({ message: "Successful", user: student, token: token });
  } catch (error) {
    console.error("Error during student login:", error);
    res.status(500).send({ message: "Error during login" });
  }
});

router.patch("/:studentId", async (req, res) => {
  const id = req.params.studentId;
  const payload = req.body;
  try {
    await StudentModel.findByIdAndUpdate({ _id: id }, payload);
    const student = await StudentModel.findById(id);
    if (!student) {
      return res.status(404).send({ message: `Student with id ${id} not found` });
    }
    res.status(200).send({ message: `Student Updated`, user: student });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
});

router.delete("/:studentId", async (req, res) => {
  const id = req.params.studentId;
  try {
    const student = await StudentModel.findByIdAndDelete({ _id: id });
    if (!student) {
      res.status(404).send({ msg: `Student with id ${id} not found` });
    }
    res.status(200).send(`tudent with id ${id} deleted`);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
});

// Auto-generate StudentID (S001, S002...)
router.get("/count", async (req, res) => {
  try {
    const count = await StudentModel.countDocuments();
    res.status(200).send({ count });
  } catch (error) {
    res.status(500).send({ message: "Error fetching student count" });
  }
});


module.exports = router;
