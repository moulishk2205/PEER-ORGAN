require('dotenv').config();
const express = require('express');
const cors = require('cors');

// ✅ FIXED PATHS (removed /src/)
const connectDb = require('./db');
const authRoutes = require('./auth');
const donorRoutes = require('./donors');
const recipientRoutes = require('./recipients');
const caseRoutes = require('./cases');
const logisticsRoutes = require('./logistics');
const documentRoutes = require('./documents');
const errorHandler = require('./errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
if (typeof connectDb === 'function') {
  connectDb();
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/recipients', recipientRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/logistics', logisticsRoutes);
app.use('/api/documents', documentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Peer Organ India backend running on port ${PORT}`);
});