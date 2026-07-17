/**
 * @desc Utility helpers for validating common input strings
 */

// Simple regex checking for a standard email pattern (e.g., name@domain.com)
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(String(email).toLowerCase());
};

// Ensures password matches strength standards (min 6 characters, at least 1 letter and 1 number)
const validatePasswordStrength = (password) => {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  return passwordRegex.test(password);
};

// Checks if any required text fields are empty or contain only blank spaces
const isEmpty = (value) => {
  if (value === undefined || value === null) return true;
  if (typeof value === 'string' && value.trim().length === 0) return true;
  return false;
};

module.exports = {
  validateEmail,
  validatePasswordStrength,
  isEmpty,
};