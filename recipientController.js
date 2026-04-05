const RecipientCase = require('./RecipientCase');
const OrganMatch = require('./OrganMatch');
const Message = require('./Message');

exports.getRecipientCase = async (req, res, next) => {
  try {
    const { caseId } = req.params;
    const rc = await RecipientCase.findOne({ caseId });
    if (!rc) return res.status(404).json({ message: 'Case not found' });
    res.json(rc);
  } catch (err) {
    next(err);
  }
};

exports.getMatches = async (req, res, next) => {
  try {
    const { caseId } = req.params;
    const rc = await RecipientCase.findOne({ caseId });
    if (!rc) return res.status(404).json({ message: 'Case not found' });
    const matches = await OrganMatch.find({ recipientCase: rc._id }).sort('-percentage');
    res.json(matches);
  } catch (err) {
    next(err);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const { caseId } = req.params;
    const messages = await Message.find({ caseId }).sort('-createdAt');
    res.json(messages);
  } catch (err) {
    next(err);
  }
};
