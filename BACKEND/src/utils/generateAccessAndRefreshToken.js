import User from '../models/User.model.js';

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    // store refresh token in database or in-memory store like Redis
    user.refreshToken = refreshToken;
    await user.save();
    return { accessToken, refreshToken };
  } catch (error) {
    console.error('Error generating tokens:', error);
  }
};

export default generateAccessAndRefreshToken;
