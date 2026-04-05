const express = require('express');
const recipientController = require('./recipientController');

const router = express.Router();

router.get('/:caseId', recipientController.getRecipientCase);
router.get('/:caseId/matches', recipientController.getMatches);
router.get('/:caseId/messages', recipientController.getMessages);

module.exports = router;
