import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export const protectAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError('Not authorized. Please log in as admin.', 401));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    next(new AppError('Invalid or expired token', 401));
  }
};
