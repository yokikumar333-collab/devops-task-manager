const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const file = "tasks.json";

// Get tasks
app.get("/tasks", (req, res) => {
    const data = fs.readFileSync(file);
    res.json(JSON.parse(data));
});

// Add task
app.post("/tasks", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync(file));
    tasks.push(req.body);
    fs.writeFileSync(file, JSON.stringify(tasks));
    res.send("Task added");
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
    let tasks = JSON.parse(fs.readFileSync(file));
    tasks = tasks.filter((t, index) => index != req.params.id);
    fs.writeFileSync(file, JSON.stringify(tasks));
    res.send("Task deleted");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});