import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import dotenv from 'dotenv';
import ApiError from '../utils/ApiError.js';

dotenv.config('./.env');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (file) => {
  if (!file) return;
  try {
    // Upload an image

    const fileArray = Array.isArray(file) ? file : [file];

    const uploadResult = [];

    for (const image of fileArray) {
      const result = await cloudinary.uploader.upload(image, {
        resource_type: 'auto',
      });

      uploadResult.push({ url: result?.url, public_id: result.public_id });
    }
    for (const file of fileArray) {
      if (file && fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    }
    return uploadResult;
  } catch (error) {
    // delete files if error occurs
    const fileArray = Array.isArray(files) ? files : [files];

    for (const file of fileArray) {
      if (file?.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
    }

    throw new ApiError(400, error.message);
  }
};

export default uploadOnCloudinary;
