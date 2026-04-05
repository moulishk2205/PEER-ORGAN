const express = require('express');
const documentController = require('./documentController');

const router = express.Router();

router.get('/:caseId', documentController.listDocuments);

module.exports = router;
