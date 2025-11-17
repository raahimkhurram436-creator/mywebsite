// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors()); // Cross-Origin requests allow karne ke liye
app.use(bodyParser.json()); // JSON body ko parse karne ke liye

// Simple dummy users data
const users = [
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' }
];

// Login API
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, message: 'Login successful!' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

// Server start karo port 3000 pe
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
