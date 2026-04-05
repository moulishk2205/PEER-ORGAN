const express = require('express');
const authController = require('./authController');

const router = express.Router();

router.post('/send-otp', authController.sendOtp);
router.post('/verify-otp', authController.verifyOtp);
router.post('/aadhaar-ekyc', authController.aadhaarEkyc);

module.exports = router;
