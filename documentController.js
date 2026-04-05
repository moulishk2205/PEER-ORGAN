const Document = require('./Document');

exports.listDocuments = async (req, res, next) => {
  try {
    const { caseId } = req.params;
    const docs = await Document.find({ caseId }).sort('createdAt');
    res.json(docs);
  } catch (err) {
    next(err);
  }
};
