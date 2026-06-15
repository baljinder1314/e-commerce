import uploadOnCloudinary from '../../config/cloudinary.js';
import Product from '../../models/Product.model.js';
import ApiError from '../../utils/ApiError.js';
import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import { getJoiError } from '../../utils/getJoiError.js';
import { productAddSchema } from '../../validation/product.validation.js';

// @desc    Get all products with pagination and search
// @route   GET /products
// @access  Public
export const allProducts = asyncHandler(async (req, res, next) => {
  // server send all product to client i want server don't send all product once it send only first 10 product and when user search or see more then it send call api again and then server send next 10 product it happens again and again until user don't stop searching.

  const page = parseInt(req.query.page) || 1; // default page is 1
  const limit = parseInt(req.query.limit) || 10; // default limit is 10
  const skip = (page - 1) * limit; // skip is the number of product to skip

  const keyword = req.query.search
    ? {
        name: {
          $regex: req.query.search,
          $options: 'i', // case insensitive
        },
      }
    : {};

  const products = await Product.find(keyword).skip(skip).limit(limit);

  const totolProducts = await Product.countDocuments(keyword);

  if (!products) {
    return next(new ApiError('No product found', 404));
  }

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { products: products, totalProducts: totolProducts },
        'Products fetched successfully',
      ),
    );
});

// @desc    Get Product in detail
// @route   GET /products
// @access  Public
export const getProductInDetail = asyncHandler(async (req, res, next) => {
  const productId = req.params.productId;

  const product = await Product.findById(productId);

  if (!product) {
    return next(new ApiError('Product not found', 404));
  }

  res
    .status(200)
    .json(new ApiResponse(200, product, 'Product fetched successfully'));
});

// @desc    Create a new product
// @route   POST /products
// @access  Private (Admin only)
export const createProduct = asyncHandler(async (req, res, next) => {
  const productData = productAddSchema.validate(req.body);
  const productImage = req.file || req.files;

  if (!productImage.length) {
    throw new ApiError(402, null, 'Product Image is required');
  }

  const imageUrl = productImage?.map((file) => file.path);

  if (productData.error || !productData.value) {
    const error = getJoiError(productData.error);
    return next(new ApiError(400, null, error || 'must required all fields'));
  }

  const productImageUrl = imageUrl && (await uploadOnCloudinary(imageUrl));

  const product = await Product.create({
    ...productData.value,
    addedBy: req.user?._id,
    image: productImageUrl,
  });

  res
    .status(200)
    .json(new ApiResponse(200, product, 'Product created successfully'));
});

// @desc    Update Product
// @route   PUT /products/:productId
// @access  Private (Admin only)
export const updateProduct = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;

  const updateProductDetails = productAddSchema.validate(req.body);
  const productImage = req.file || req.files;

  if (!productImage.length) {
    throw new ApiError(402, null, 'Product Image is required');
  }

  if (updateProductDetails.error || !updateProductDetails.value) {
    const error = getJoiError(updateProductDetails.error);
    return next(new ApiError(400, null, error || 'must required all fields'));
  }

  const imageUrl = productImage?.map((file) => file.path);

  const productImageUrl = imageUrl && (await uploadOnCloudinary(imageUrl));

  const product = await Product.findByIdAndUpdate(
    productId,
    {
      $set: {
        ...updateProductDetails?.value,
        image: productImageUrl,
      },
    },
    {
      returnDocument: 'after',
    },
  );

  res
    .status(200)
    .json(new ApiResponse(200, product, 'Product is updated Successfuly'));
});

// @desc    Delete Product
// @route   DELETE /products/:productId
// @access  Private (Admin only)
export const deleteProduct = asyncHandler(async (req, res, next) => {
  const { productId } = req.params;

  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    return next(new ApiError(404, null, 'Product is not found'));
  }

  res
    .status(200)
    .json(new ApiResponse(200, product, 'Product deleted Successfuly'));
});

export const getAllProductsForAdmin = asyncHandler(async (req, res, next) => {
  console.log(req.user);
  const products = await Product.find({ addedBy: req.user._id });
  if (!products) {
    return next(new ApiError('No product found', 404));
  }
  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { products: products },
        'Products fetched successfully',
      ),
    );
});
