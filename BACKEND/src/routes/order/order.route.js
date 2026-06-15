import { Router } from 'express';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { admin } from '../../middlewares/admin.middleware.js';
import {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  cancelMyOrder,
  getAdminOrders,
  getAdminDashboardStats,
} from '../../controllers/order/order.controller.js';

const orderRoute = Router();

// POST /api/orders
orderRoute.route('/').post(authMiddleware, placeOrder);

// GET /api/orders/my-orders
orderRoute.route('/my-orders').get(authMiddleware, getMyOrders);

// GET /api/orders/:id
orderRoute.route('/:id').get(authMiddleware, getOrderById);

// PUT /api/orders/:id/cancel
orderRoute.route('/:id/cancel').put(authMiddleware, cancelMyOrder);

// PUT /api/orders/:id/status
orderRoute.route('/:id/status').put(authMiddleware, admin, updateOrderStatus);

// GET /api/orders/admin/all
orderRoute.route('/admin/all').get(authMiddleware, admin, getAdminOrders);

// GET /api/orders/admin/dashboard
orderRoute
  .route('/admin/dashboard')
  .get(authMiddleware, admin, getAdminDashboardStats);

export default orderRoute;
