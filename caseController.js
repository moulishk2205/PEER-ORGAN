const CoordinatorCase = require('./CoordinatorCase');

exports.listCases = async (req, res, next) => {
  try {
    const cases = await CoordinatorCase.find().sort('-createdAt');
    res.json(cases);
  } catch (err) {
    next(err);
  }
};
