module.exports = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Ehhez a művelethez admin jogosultság szükséges.' });
  }

  return next();
};
