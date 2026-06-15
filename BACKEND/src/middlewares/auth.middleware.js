import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';
import User from '../models/User.model.js';
import dotenv from 'dotenv';

dotenv.config('./.env');

export const authMiddleware = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      throw new ApiError(401, null, 'Unauthorized');
    }

    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
    
    const user = await User.findById(decoded?.id);

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(401, null, error.message || 'Unauthorized');
  }
};
