const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

let users = [
  { id: 1, name: "John Doe", image: "john.png", gender: "male" },
  { id: 2, name: "Jane Smith", image: "jane.png", gender: "female" }
];
let nextId = 3;

app.get("/api/users", (req, res) => res.json(users));

app.get("/api/users/randomuser", (req, res) => {
  if (users.length === 0) return res.status(404).json({ message: "No users available." });
  res.json(users[Math.floor(Math.random() * users.length)]);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "Invalid user ID." });
  const user = users.find((item) => item.id === id);
  if (!user) return res.status(404).json({ message: `User with ID ${id} was not found.` });
  res.json(user);
});

app.post("/api/users", (req, res) => {
  const { name, gender, image } = req.body;
  if (!name || !gender) return res.status(400).json({ message: "Name and gender are required." });
  const user = { id: nextId++, name, gender, ...(image ? { image } : {}) };
  users.push(user);
  res.status(201).json(user);
});

app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "Invalid user ID." });
  const user = users.find((item) => item.id === id);
  if (!user) return res.status(404).json({ message: `User with ID ${id} was not found.` });
  ["name", "gender", "image"].forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) user[field] = req.body[field];
  });
  res.json(user);
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "Invalid user ID." });
  const index = users.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ message: `User with ID ${id} was not found.` });
  const deleted = users[index];
  users.splice(index, 1);
  res.json(deleted);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
