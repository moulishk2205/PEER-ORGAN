const express = require('express');
const logisticsController = require('./logisticsController');

const router = express.Router();

router.get('/:caseId', logisticsController.getLogistics);

module.exports = router;
