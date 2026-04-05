const express = require('express');
const caseController = require('./caseController');

const router = express.Router();

router.get('/', caseController.listCases);

module.exports = router;
