import { Router } from 'express';
import {
  allProducts,
  createProduct,
  deleteProduct,
  getAllProductsForAdmin,
  getProductInDetail,
  updateProduct,
} from '../../controllers/product/product.controller.js';
import { admin } from '../../middlewares/admin.middleware.js';
import upload from '../../middlewares/mutler.middleware.js';

const productRouter = Router();

// @desc    Get all products with pagination and search
// @route   GET /products
// @access  Public
productRouter.route('/').get(allProducts);
productRouter.route('/:productId').get(getProductInDetail);

// @desc    Create a new product
// @route   POST /products
// @access  Private (Admin only)
productRouter.route('/').post(admin, upload.array('image', 5), createProduct);

// @desc    Update Product
// @route   PUT /products/:productId
// @access  Private (Admin only)
productRouter
  .route('/:productId')
  .put(admin, upload.array('image', 5), updateProduct);

productRouter.route('/:productId').delete(admin, deleteProduct);


productRouter.route('/admin/products').get(admin, getAllProductsForAdmin);

export default productRouter;
