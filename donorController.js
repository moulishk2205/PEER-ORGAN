// ✅ FIXED PATHS (removed ./)
const User = require('./User');
const DonorPledge = require('./DonorPledge');

// For demo, use a single donor user with emailOrMobile 'demo@donor.in'

async function getOrCreateDemoDonor() {
  let user = await User.findOne({ emailOrMobile: 'demo@donor.in' });

  if (!user) {
    user = await User.create({
      name: 'Demo Donor',
      emailOrMobile: 'demo@donor.in',
      role: 'DONOR',
      isVerified: true,
    });
  }

  let pledge = await DonorPledge.findOne({ user: user._id });

  if (!pledge) {
    pledge = await DonorPledge.create({
      user: user._id,
      organs: ['Kidney', 'Liver', 'Heart'],
      registrationStatus: 'ACTIVE',
      familyConsentStatus: 'PENDING',
      nottoId: 'TN-2104',
    });
  }

  return { user, pledge };
}

// ✅ GET Dashboard
exports.getDashboard = async (req, res, next) => {
  try {
    const { user, pledge } = await getOrCreateDemoDonor();

    res.json({
      donor: {
        id: user._id,
        name: user.name,
        emailOrMobile: user.emailOrMobile,
        nottoId: pledge.nottoId,
      },
      pledge: {
        organs: pledge.organs,
        registrationStatus: pledge.registrationStatus,
        familyConsentStatus: pledge.familyConsentStatus,
      },
    });

  } catch (err) {
    next(err);
  }
};

// ✅ UPDATE Pledge
exports.updatePledge = async (req, res, next) => {
  try {
    const { organs, familyConsentStatus } = req.body;

    const { user, pledge } = await getOrCreateDemoDonor();

    if (Array.isArray(organs)) {
      pledge.organs = organs;
    }

    if (familyConsentStatus) {
      pledge.familyConsentStatus = familyConsentStatus;
    }

    await pledge.save();

    res.json({
      message: 'Pledge updated',
      pledge
    });

  } catch (err) {
    next(err);
  }
};