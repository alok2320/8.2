
require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const authenticateToken = require('./middleware/authenticateToken');
const authorizeRole = require('./middleware/authorizeRole');

const app = express();
app.use(express.json());

// Login issues token with role
app.post('/login', (req, res) => {
  const { username, role } = req.body;
  const token = jwt.sign({ username, role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Admin only
app.get('/admin', authenticateToken, authorizeRole('Admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.username}` });
});

// Moderator or Admin
app.get('/moderate', authenticateToken, authorizeRole('Admin', 'Moderator'), (req, res) => {
  res.json({ message: `Moderation tools available, ${req.user.username}` });
});

// Any authenticated user
app.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: `Your profile, ${req.user.username}` });
});

app.listen(3000, () => console.log('Server running on port 3000'));
