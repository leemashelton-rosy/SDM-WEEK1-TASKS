const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Student data
let students = [
    { id: 1, name: "Arun", course: "BCA", age: 21 },
    { id: 2, name: "Priya", course: "BSc", age: 20 }
];

// 1. GET - View all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 2. GET - View student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        course: req.body.course,
        age: req.body.age
    };

    if (!newStudent.name || !newStudent.course || newStudent.age === undefined) {
        return res.status(400).json({ message: "Please provide name, course and age" });
    }

    students.push(newStudent);
    res.status(201).json(newStudent);
});
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name;
    student.course = req.body.course;
    student.age = req.body.age;

    res.json(student);
});
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);
    res.json({ message: "Student deleted successfully" });
});