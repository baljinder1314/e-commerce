import ApiError from '../utils/ApiError.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.model.js';

dotenv.config('./.env');
export const admin = async (req, res, next) => {
  const accessToken = req.cookies?.accessToken;

  const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);

  const user = await User.findById(decoded.id);

  if (user.role !== 'admin') {
    throw new ApiError(403, null, 'Forbidden');
  }
  req.user = user;
  next();
};
