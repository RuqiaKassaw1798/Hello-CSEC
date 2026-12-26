
const express = require("express");

const app = express();
const PORT = 3001;

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Abel",
    age: 21,
    department: "Computer Science"
  },
  {
    id: 2,
    name: "Meron",
    age: 20,
    department: "Software Engineering"
  }
];

function validateStudent(name, age, department) {
  return (
    typeof name === "string" &&
    name.trim() !== "" &&
    age !== undefined &&
    Number.isInteger(Number(age)) &&
    Number(age) > 0 &&
    typeof department === "string" &&
    department.trim() !== ""
  );
}

app.get("/", (req, res) => {
  res.status(200).send("Welcome to the Student Management API!");
});

app.get("/api/students", (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    students: students
  });
});

app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  res.status(200).json({
    success: true,
    student: student
  });
});

app.post("/api/students", (req, res) => {
  const { name, age, department } = req.body || {};

  if (!validateStudent(name, age, department)) {
    return res.status(400).json({
      success: false,
      message: "Valid name, positive age, and department are required"
    });
  }

  const newStudent = {
    id: students.length > 0
      ? Math.max(...students.map((student) => student.id)) + 1
      : 1,
    name: name.trim(),
    age: Number(age),
    department: department.trim()
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    student: newStudent
  });
});

app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const { name, age, department } = req.body || {};

  if (!validateStudent(name, age, department)) {
    return res.status(400).json({
      success: false,
      message: "Valid name, positive age, and department are required"
    });
  }

  student.name = name.trim();
  student.age = Number(age);
  student.department = department.trim();

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    student: student
  });
});

app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const studentIndex = students.findIndex(
    (student) => student.id === id
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    student: deletedStudent
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
