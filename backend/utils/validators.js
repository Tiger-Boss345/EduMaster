const validator = require('validator');

const validateEmail = (email) => {
  return validator.isEmail(email);
};

const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return regex.test(password);
};

const validatePhoneNumber = (phone) => {
  return validator.isMobilePhone(phone, 'en-IN');
};

const validateURL = (url) => {
  return validator.isURL(url);
};

const validateMongoId = (id) => {
  return validator.isMongoId(id);
};

const sanitizeInput = (input) => {
  return validator.trim(input);
};

module.exports = {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateURL,
  validateMongoId,
  sanitizeInput
};
