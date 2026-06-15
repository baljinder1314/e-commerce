import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import {
  userLoginSchema,
  userRegisterSchema,
} from '../../validation/userRegister.js';
import ApiError from '../../utils/ApiError.js';
import User from '../../models/User.model.js';
import generateAccessAndRefreshToken from '../../utils/generateAccessAndRefreshToken.js';
import uploadOnCloudinary from '../../config/cloudinary.js';
import { getJoiError } from '../../utils/getJoiError.js';

const options = {
  httpOnly: true,
  sameSite: 'none',
  secure: true,
};

export const registerUser = asyncHandler(async (req, res, next) => {
  // take the data from  body or user;
  // check if data is empty or not;
  // check if user Exist or not;
  // create user in database;
  // generate tokens for user;
  const userData = userRegisterSchema.validate(req.body);

  if (userData.error || !userData.value) {
    const error = getJoiError(userData?.error);
    throw new ApiError(401, null, error || 'must required all fields');
  }

  const { name, email, password, role } = userData?.value;
  const avatar = req.file ? req.file?.path : '';
  let url, public_id;
  if (avatar) {
    const data = await uploadOnCloudinary(avatar);
    const { url, public_id } = data[0];
  }

  const user = await User.findOne({ email });

  if (user) {
    return next(new ApiError(400, null, 'User already exist with this email'));
  }

  const createdUser = await User.create({
    name,
    email,
    password,
    avatar: url ? url : '',
    avatarPublicId: public_id ? public_id : '',
    role,
  });

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    createdUser?._id,
  );

  const sendUser = await User.findById(createdUser._id).select('-password');

  res
    .status(201)
    .cookie('accessToken', accessToken, options)
    .cookie('refreshToken', refreshToken, options)
    .json(
      new ApiResponse(201, { user: sendUser }, 'User registered successfully'),
    );
});

export const loginUser = asyncHandler(async (req, res, next) => {
  // take the data from user email and password;
  // check if data is empty or not;
  //check if user exist or not;
  //compare the password;
  // generate tokens for user;
  // send response to user;

  const userData = userLoginSchema.validate(req.body);

  if (userData.error || !userData.value) {
    const error = getJoiError(userData?.error);
    throw new ApiError(401, null, error || 'must required all fields');
  }

  const { email, password } = userData?.value;

  const user = await User.findOne({ email });

  if (!user) {
    return next(new ApiError(400, null, 'Register first to login'));
  }

  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    return next(new ApiError(400, null, 'Invalid  password'));
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user?._id,
  );

  const sendUser = await User.findById(user._id).select('-password');

  res
    .status(200)
    .cookie('accessToken', accessToken, options)
    .cookie('refreshToken', refreshToken, options)
    .json(
      new ApiResponse(200, { user: sendUser }, 'User logged in successfully'),
    );
});

export const logoutUser = asyncHandler(async (req, res, next) => {
  const user = req.user;

  const logoutUser = await User.findByIdAndUpdate(
    user._id,
    { $unset: { refreshToken: 1 } },
    { returnDocument: 'after' },
  );

  res
    .status(200)
    .clearCookie('accessToken', options)
    .clearCookie('refreshToken', options)
    .json(
      new ApiResponse(
        200,
        { user: logoutUser },
        'User logged out successfully',
      ),
    );
});

export const me = asyncHandler(async (req, res) => {
  const user = req.user;
  return res.status(200).json(new ApiResponse(200, { user }, 'Done'));
});
