const express = require('express');
const router = express.Router();

// Get user settings
router.get('/', (req, res) => {
  res.json({
    scanFrequency: 'daily',
    autoUpdate: true,
    notifications: true,
    theme: 'dark',
    premium: true,
    subscriptionCost: '$3/month'
  });
});

// Update settings
router.put('/', (req, res) => {
  const { scanFrequency, autoUpdate, notifications } = req.body;
  res.json({
    message: 'Settings updated successfully',
    scanFrequency,
    autoUpdate,
    notifications
  });
});

// Get license info
router.get('/license', (req, res) => {
  res.json({
    version: '1.0.0',
    type: 'Premium',
    cost: '$3',
    status: 'active',
    licenseKey: 'xxxx-xxxx-xxxx-xxxx'
  });
});

module.exports = router;
