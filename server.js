require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/database');
const eventRoutes = require('./routes/events');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes (must come BEFORE static file serving)
app.use('/api/events', eventRoutes);
app.use('/api', authRoutes);
app.use('/api/admin', adminRoutes);

// Static file serving (after API routes)
app.use(express.static(__dirname));

// Serve HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/login.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/organizer.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'organizer.html'));
});

app.get('/attendee.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'attendee.html'));
});

app.get('/admin.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});