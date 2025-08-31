const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Store users in memory (array)
let users = [
  { username: "anu", password: "123" }  // default user
];

// ✅ Signup route
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  // Check if user already exists
  const existing = users.find(u => u.username === username);
  if (existing) {
    return res.status(400).send({ success: false, message: "User already exists" });
  }

  // Add new user
  users.push({ username, password });
  console.log("Updated users:", users);
  res.send({ success: true, message: "Signup successful" });
});

// ✅ Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.send(true);
  } else {
    res.send(false);
  }
});

app.listen(5000, () => {
  console.log("server started at port 5000");
});
