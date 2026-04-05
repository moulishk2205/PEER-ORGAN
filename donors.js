const express = require('express');
const donorController = require('./donorController');

const router = express.Router();

// Donor routes
router.get('/dashboard', donorController.getDashboard);
router.post('/pledge', donorController.updatePledge);

module.exports = router;