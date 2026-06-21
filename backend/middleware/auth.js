const jwt = require('jsonwebtoken');
const { errors } = require('../utils/errorHandler');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    throw errors.UNAUTHORIZED('No token provided');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    throw errors.UNAUTHORIZED('Invalid token');
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw errors.FORBIDDEN('Insufficient permissions');
    }
    next();
  };
};

module.exports = { authenticate, authorize };
