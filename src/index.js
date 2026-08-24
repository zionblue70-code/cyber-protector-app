// Cyber Protector App - Main Entry Point
const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Import routes
const protectionRoutes = require('./routes/protection');
const monitoringRoutes = require('./routes/monitoring');
const settingsRoutes = require('./routes/settings');

// Routes
app.use('/api/protection', protectionRoutes);
app.use('/api/monitoring', monitoringRoutes);
app.use('/api/settings', settingsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Cyber Protector App is running', timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🛡️  Cyber Protector App running on port ${PORT}`);
  console.log(`Premium Version: $3/month`);
});

module.exports = app;
