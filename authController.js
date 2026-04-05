// Simple in-memory OTP demo. Replace with real provider in production.

const otpStore = new Map();

exports.sendOtp = async (req, res, next) => {
  try {
    const { emailOrMobile } = req.body;
    if (!emailOrMobile) {
      return res.status(400).json({ message: 'emailOrMobile is required' });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(emailOrMobile, otp);
    console.log('Demo OTP for', emailOrMobile, 'is', otp);
    res.json({ message: 'OTP sent (demo only)' });
  } catch (err) {
    next(err);
  }
};

exports.verifyOtp = async (req, res, next) => {
  try {
    const { emailOrMobile, otp } = req.body;
    if (!emailOrMobile || !otp) {
      return res.status(400).json({ message: 'emailOrMobile and otp are required' });
    }
    const stored = otpStore.get(emailOrMobile);
    if (stored && stored === otp) {
      otpStore.delete(emailOrMobile);
      return res.json({ verified: true });
    }
    return res.status(400).json({ verified: false, message: 'Invalid OTP' });
  } catch (err) {
    next(err);
  }
};

exports.aadhaarEkyc = async (req, res, next) => {
  try {
    const { aadhaarNumber } = req.body;
    if (!aadhaarNumber) {
      return res.status(400).json({ message: 'aadhaarNumber is required' });
    }
    // Demo only: accept any 12-digit number and return a fake ABHA ID
    if (!/^\d{12}$/.test(aadhaarNumber)) {
      return res.status(400).json({ message: 'Invalid Aadhaar format' });
    }
    const abhaId = 'ABHA-' + aadhaarNumber.slice(-4);
    res.json({ verified: true, abhaId });
  } catch (err) {
    next(err);
  }
};
