const getMiddleWare = function (req, res, next) {
  let auth = req.headers.authorization;
  if (auth === '123456789') {
    next();
  } else {
    res.send('you are not authorized');
  }
};

module.exports = getMiddleWare;