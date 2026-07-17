import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  // Using process.env directly per your preference
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

export default generateToken;