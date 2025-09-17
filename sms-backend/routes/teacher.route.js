// const express = require("express");
// const { TeacherModel } = require("../models/teacher.model");
// require("dotenv").config();
// const jwt = require("jsonwebtoken");


// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const teachers = await TeacherModel.find();
//     res.status(200).send(teachers);
//   } catch (error) {
//     console.log(error);
//     res.status(400).send({ error: "Something went wrong" });
//   }
// });

// router.post("/register", async (req, res) => {
//   const { email } = req.body;
//   try {
//     const teacher = await TeacherModel.findOne({ email });
//     if (teacher) {
//       return res.send({
//         message: "Teacher already exists",
//       });
//     }
//     let value = new TeacherModel(req.body);
//     await value.save();
//     const data = await TeacherModel.findOne({ email });
//     return res.send({ data, message: "Registered" });
//   } catch (error) {
//     res.send({ message: "error" });
//   }
// });

// // router.post("/login", async (req, res) => {
// //   const { docID, password } = req.body;
// //   try {
// //     const teacher = await TeacherModel.findOne({ docID, password });

// //     if (teacher) {
// //       const token = jwt.sign({ foo: "bar" }, process.env.key, {
// //         expiresIn: "24h",
// //       });
// //       res.send({ message: "Successful", user: teacher, token: token });
// //     } else {
// //       res.send({ message: "Wrong credentials" });
// //     }
// //   } catch (error) {
// //     console.log({ message: "Error" });
// //     console.log(error);
// //   }
// // });

// router.post("/login", async (req, res) => {
//   const { teacherID, password } = req.body; // Use teacherID here
//   try {
//     // Find the teacher by teacherID
//     const teacher = await TeacherModel.findOne({ teacherID }); // Use teacherID here
//     if (!teacher) {
//       return res.status(401).send({ message: "Wrong credentials" });
//     }

//     // Compare the provided password with the hashed password in the database
//     const isPasswordValid = (password === teacher.password);
//     if (!isPasswordValid) {
//       return res.status(401).send({ message: "Wrong credentials" });
//     }

//     // Generate a JWT token
//     const token = jwt.sign({ id: teacher._id, userType: teacher.userType }, process.env.key, {
//       expiresIn: "24h",
//     });

//     res.status(200).send({ message: "Successful", user: teacher, token: token });
//   } catch (error) {
//     console.error("Error during teacher login:", error);
//     res.status(500).send({ message: "Error during login" });
//   }
// });

// router.patch("/:teacherId", async (req, res) => {
//   const id = req.params.teacherId;
//   const payload = req.body;
//   try {
//     await TeacherModel.findByIdAndUpdate({ _id: id }, payload);
//     const teacher = await TeacherModel.findById(id);
//     if (!teacher) {
//       return res
//         .status(404)
//         .send({ message: `Teacher with id ${id} not found` });
//     }
//     res.status(200).send({ message: `Teacher Updated`, user: teacher });
//   } catch (error) {
//     console.log(error);
//     res.status(400).send({ error: "Something went wrong, unable to Update." });
//   }
// });

// router.delete("/:teacherId", async (req, res) => {
//   const id = req.params.teacherId;
//   try {
//     const teacher = await TeacherModel.findByIdAndDelete({ _id: id });
//     if (!teacher) {
//       res.status(404).send({ msg: `Teacher with id ${id} not found` });
//     }
//     res.status(200).send(`Teacher with id ${id} deleted`);
//   } catch (error) {
//     console.log(error);
//     res.status(400).send({ error: "Something went wrong, unable to Delete." });
//   }
// });

// module.exports = router;


const express = require("express");
const { TeacherModel } = require("../models/teacher.model");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const router = express.Router();

// GET all teachers
router.get("/", async (req, res) => {
  try {
    const teachers = await TeacherModel.find();
    res.status(200).send(teachers);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong" });
  }
});

// GET total teacher count (for auto ID generation)
router.get("/count", async (req, res) => {
  try {
    const count = await TeacherModel.countDocuments();
    res.status(200).send({ count });
  } catch (err) {
    res.status(500).send({ message: "Error fetching teacher count" });
  }
});

// GET teacher by teacherID
router.get("/:teacherID", async (req, res) => {
  try {
    const teacher = await TeacherModel.findOne({ teacherID: req.params.teacherID });
    if (!teacher) return res.status(404).send({ message: "Teacher not found" });
    res.status(200).send(teacher);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error fetching teacher" });
  }
});

// POST /register - add teacher
router.post("/register", async (req, res) => {
  const { email } = req.body;
  try {
    const exists = await TeacherModel.findOne({ email });
    if (exists) return res.send({ message: "Teacher already exists" });

    // Auto-generate teacherID if not provided
    if (!req.body.teacherID) {
      const count = await TeacherModel.countDocuments();
      const id = (count + 1).toString().padStart(3, "0");
      req.body.teacherID = `T${id}`;
    }

    const teacher = new TeacherModel(req.body);
    await teacher.save();
    res.send({ data: teacher, message: "Registered" });
  } catch (error) {
    console.log(error);
    res.send({ message: "error" });
  }
});

// POST /login
router.post("/login", async (req, res) => {
  const { teacherID, password } = req.body;
  try {
    const teacher = await TeacherModel.findOne({ teacherID });
    if (!teacher || teacher.password !== password) {
      return res.status(401).send({ message: "Wrong credentials" });
    }

    const token = jwt.sign({ id: teacher._id, userType: teacher.userType }, process.env.key, {
      expiresIn: "24h",
    });

    res.status(200).send({ message: "Successful", user: teacher, token });
  } catch (error) {
    console.error("Error during teacher login:", error);
    res.status(500).send({ message: "Error during login" });
  }
});

// PATCH - update teacher
router.patch("/:teacherId", async (req, res) => {
  const id = req.params.teacherId;
  const payload = req.body;
  try {
    const updatedTeacher = await TeacherModel.findByIdAndUpdate(id, payload, { new: true });
    if (!updatedTeacher) {
      return res.status(404).send({ message: `Teacher with id ${id} not found` });
    }
    res.status(200).send({ message: "Teacher Updated", user: updatedTeacher });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Update." });
  }
});

// DELETE - remove teacher
router.delete("/:teacherId", async (req, res) => {
  const id = req.params.teacherId;
  try {
    const deletedTeacher = await TeacherModel.findByIdAndDelete(id);
    if (!deletedTeacher) {
      return res.status(404).send({ message: `Teacher with id ${id} not found` });
    }
    res.status(200).send({ message: `Teacher with id ${id} deleted` });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Something went wrong, unable to Delete." });
  }
});

module.exports = router;
