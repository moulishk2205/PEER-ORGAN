const LogisticsStatus = require('./LogisticsStatus');

exports.getLogistics = async (req, res, next) => {
  try {
    const { caseId } = req.params;
    const log = await LogisticsStatus.findOne({ caseId });
    if (!log) return res.status(404).json({ message: 'Logistics not found' });
    res.json(log);
  } catch (err) {
    next(err);
  }
};
