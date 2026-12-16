const express = require("express");
const app = express();
app.use(express.json());

let employees = [
  { id: 1, name: "Rahul", role: "DevOps Engineer" },
  { id: 2, name: "Amit", role: "Cloud Engineer" }
];

app.get("/", (req, res) => {
  res.json({ message: "DevOps Employee API", version: "1.0.0", status: "running" });
});

app.get("/health", (req, res) => res.json({ status: "UP" }));

app.get("/api/employees", (req, res) => res.json(employees));

app.get("/api/employees/:id", (req, res) => {
  const employee = employees.find(e => e.id === Number(req.params.id));
  if (!employee) return res.status(404).json({ error: "Employee not found" });
  res.json(employee);
});

app.post("/api/employees", (req, res) => {
  const { name, role } = req.body;
  if (!name || !role) return res.status(400).json({ error: "Name and role required" });
  const employee = {
    id: employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1,
    name, role
  };
  employees.push(employee);
  res.status(201).json(employee);
});

app.delete("/api/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!employees.some(e => e.id === id))
    return res.status(404).json({ error: "Employee not found" });
  employees = employees.filter(e => e.id !== id);
  res.json({ message: "Employee deleted successfully" });
});

module.exports = app;
