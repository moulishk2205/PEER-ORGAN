require('dotenv').config();
const mongoose = require('mongoose');
const connectDb = require('../src/config/db');

const User = require('../src/models/User');
const DonorPledge = require('../src/models/DonorPledge');
const RecipientCase = require('../src/models/RecipientCase');
const OrganMatch = require('../src/models/OrganMatch');
const CoordinatorCase = require('../src/models/CoordinatorCase');
const LogisticsStatus = require('../src/models/LogisticsStatus');
const Document = require('../src/models/Document');
const Message = require('../src/models/Message');

async function run() {
  await connectDb();

  await Promise.all([
    User.deleteMany({}),
    DonorPledge.deleteMany({}),
    RecipientCase.deleteMany({}),
    OrganMatch.deleteMany({}),
    CoordinatorCase.deleteMany({}),
    LogisticsStatus.deleteMany({}),
    Document.deleteMany({}),
    Message.deleteMany({}),
  ]);

  const donor = await User.create({
    name: 'Demo Donor',
    emailOrMobile: 'demo@donor.in',
    role: 'DONOR',
    isVerified: true,
  });

  await DonorPledge.create({
    user: donor._id,
    organs: ['Kidney', 'Liver', 'Heart', 'Lungs', 'Corneas'],
    registrationStatus: 'ACTIVE',
    familyConsentStatus: 'PENDING',
    nottoId: 'TN-2104',
  });

  const recipient = await User.create({
    name: 'Demo Recipient',
    emailOrMobile: 'demo@recipient.in',
    role: 'RECIPIENT',
    isVerified: true,
  });

  const rc = await RecipientCase.create({
    user: recipient._id,
    caseId: '2847',
    organ: 'Kidney',
    bloodGroup: 'B',
    statusPills: ['Active Matches', 'Critical Window', 'NOTTO Reviewing', 'ABHA Linked', 'Blood B'],
    viabilityWindowMinutes: 18420,
    viabilityExpiresAt: new Date(Date.now() + 18420 * 60 * 1000),
  });

  await OrganMatch.insertMany([
    {
      recipientCase: rc._id,
      percentage: 91,
      organ: 'Kidney',
      bloodGroup: 'B',
      distanceKm: 12,
      hlaScore: 46,
      badge: 'Swap Available',
    },
    {
      recipientCase: rc._id,
      percentage: 87,
      organ: 'Liver',
      bloodGroup: 'O',
      distanceKm: 34,
      hlaScore: 36,
      badge: 'Authorization Required',
    },
    {
      recipientCase: rc._id,
      percentage: 94,
      organ: 'Heart',
      bloodGroup: 'A',
      distanceKm: 6,
      hlaScore: 56,
      badge: 'Critical Window',
    },
    {
      recipientCase: rc._id,
      percentage: 78,
      organ: 'Corneas',
      bloodGroup: 'AB',
      distanceKm: 89,
      hlaScore: 26,
      badge: 'NOTTO Review',
    },
  ]);

  await CoordinatorCase.insertMany([
    {
      caseId: '2847',
      organ: 'Kidney',
      route: 'TN-2104 → KA-0892',
      matchPercentage: 91,
      statusChip: 'Active',
      viabilityText: '18h 42m',
    },
    {
      caseId: '2846',
      organ: 'Heart',
      route: 'MH-1938 → TN-0441',
      matchPercentage: 94,
      statusChip: 'Critical',
      viabilityText: '3h 12m',
    },
    {
      caseId: '2844',
      organ: 'Liver',
      route: 'AP-0211 → TN-1102',
      matchPercentage: 87,
      statusChip: 'Pending NOTTO',
      viabilityText: '11h 05m',
    },
    {
      caseId: '2841',
      organ: 'Corneas',
      route: 'KA-0099 → TN-2201',
      matchPercentage: 78,
      statusChip: 'Doc Required',
      viabilityText: '29h 00m',
    },
    {
      caseId: '2839',
      organ: 'Lungs',
      route: 'TN-0012 → KA-1847',
      matchPercentage: 89,
      statusChip: 'Active',
      viabilityText: '5h 20m',
    },
  ]);

  await LogisticsStatus.create({
    caseId: '2847',
    greenCorridor: 'Ready',
    greenCorridorSub: 'NH-48 14 km cleared',
    airAmbulance: 'Available',
    airAmbulanceSub: 'DGCA clearance confirmed',
    eta: '2h 15m',
    etaSub: 'Chennai → Bengaluru',
    policeEscort: 'Confirmed',
    policeEscortSub: 'TN Police Unit 14',
    hospitalOt: 'Ready',
    hospitalOtSub: 'Manipal BLR OT-3',
    organViability: '18h 42m',
    organViabilitySub: 'Kidney cold ischemia',
  });

  await Document.insertMany([
    {
      caseId: '2841',
      name: 'Form 10 Recipient Authorization',
      description: 'Required for NOTTO approval',
      status: 'REQUIRED',
    },
    {
      caseId: '2846',
      name: 'Brain Death Certificate',
      description: 'Two neurologist signatures required',
      status: 'REQUIRED',
    },
    {
      caseId: '2844',
      name: 'Living Donor Consent Form 1A',
      description: 'Submitted 14:10 today',
      status: 'VERIFIED',
    },
    {
      caseId: '2847',
      name: 'ABHA Verification Report',
      description: 'Auto-generated via UIDAI',
      status: 'VERIFIED',
    },
    {
      caseId: '2846',
      name: 'Family Consent Posthumous Retrieval',
      description: 'Next-of-kin signature required',
      status: 'REQUIRED',
    },
  ]);

  await Message.insertMany([
    {
      caseId: '2847',
      type: 'Status Update',
      text: 'Case 2847 NOTTO authorization in progress. Expected clearance 2h.',
      timeLabel: '14:32',
    },
    {
      caseId: '2847',
      type: 'Document Required',
      text: 'Please upload Form 10 THOA to complete NOTTO authorization for Case 2847.',
      timeLabel: '13:18',
    },
    {
      caseId: '2847',
      type: 'Coordinator Message',
      text: 'Dr. Ramesh Manipal BLR OT team briefed. Ready for receipt upon clearance.',
      timeLabel: '12:55',
    },
  ]);

  console.log('Seed data created');
  await mongoose.disconnect();
}

run().catch(err => {
  console.error(err);
  mongoose.disconnect();
});
