import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      throw new AppError('Admin credentials are not configured on the server', 500);
    }

    if (email !== adminEmail) {
      throw new AppError('Invalid email or password', 401);
    }

    const passwordMatch =
      adminPassword.startsWith('$2')
        ? await bcrypt.compare(password, adminPassword)
        : password === adminPassword;

    if (!passwordMatch) {
      throw new AppError('Invalid email or password', 401);
    }

    const token = jwt.sign(
      { email, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: { email, role: 'admin' },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    data: req.admin,
  });
};
