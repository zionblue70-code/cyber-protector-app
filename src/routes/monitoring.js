const express = require('express');
const router = express.Router();

// Get network monitoring data
router.get('/network', (req, res) => {
  res.json({
    activeConnections: 12,
    incomingTraffic: '2.3 MB/s',
    outgoingTraffic: '1.1 MB/s',
    blockedAttempts: 5,
    suspiciousActivities: 0
  });
});

// Get real-time alerts
router.get('/alerts', (req, res) => {
  res.json({
    alerts: [
      {
        id: 1,
        type: 'warning',
        message: 'Suspicious login attempt detected',
        timestamp: new Date()
      }
    ],
    unreadCount: 1
  });
});

// Get system health
router.get('/system-health', (req, res) => {
  res.json({
    cpuUsage: '25%',
    memoryUsage: '45%',
    diskHealth: 'good',
    appStatus: 'healthy'
  });
});

module.exports = router;
