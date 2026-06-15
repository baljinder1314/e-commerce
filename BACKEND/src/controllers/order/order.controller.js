//    POST /api/orders
//    Logged-in user places an order
//    Validates stock, snapshots prices, saves order

import Product from '../../models/Product.model.js';
import Order from '../../models/Order.model.js';
import User from '../../models/User.model.js';
import ApiError from '../../utils/ApiError.js';
import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

const statusTransitions = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};

const getOrderIdFromParams = (id) => {
  if (!id) throw new ApiError(400, null, 'Order id is required');
  return id;
};

export const placeOrder = asyncHandler(async (req, res, next) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!items || items.length === 0) {
    throw new ApiError(400, null, 'No items in order');
  }
  if (!shippingAddress) {
    throw new ApiError(400, null, 'shippingAddress is required');
  }
  if (!paymentMethod) {
    throw new ApiError(400, null, 'paymentMethod is required');
  }

  const userId = req.user?._id;
  if (!userId) {
    throw new ApiError(401, null, 'Unauthorized');
  }

  const productObjectIds = items.map((i) => i.product);
  const dbProducts = await Product.find({ _id: { $in: productObjectIds } });

  if (dbProducts.length !== items.length) {
    throw new ApiError(404, null, 'One or more products not found');
  }

  const orderItems = [];
  let itemsPrice = 0;

  // Validate stock and create snapshot items
  for (const item of items) {
    const product = dbProducts.find((p) => p._id.toString() === item.product);
    if (!product) {
      throw new ApiError(404, null, 'One or more products not found');
    }

    if (product.stock < item.quantity) {
      throw new ApiError(
        400,
        null,
        `Insufficient stock for "${product.name}". Available: ${product.stock}`,
      );
    }

    const linePrice = product.price * item.quantity;
    itemsPrice += linePrice;

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.image?.[0]?.url || product.image?.[0] || '',
      quantity: item.quantity,
    });
  }

  // Decrement stock (best-effort; transaction not set up in this codebase)
  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity },
    });
  }

  const taxPrice = 0;
  const shippingPrice = 0;
  const couponDiscount = 0;
  const totalPrice = itemsPrice + taxPrice + shippingPrice - couponDiscount;

  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    couponDiscount,
    paymentMethod,
    status: 'pending',
  });

  return res
    .status(201)
    .json(new ApiResponse(201, order, 'Order placed successfully'));
});

// GET /api/orders/my-orders
export const getMyOrders = asyncHandler(async (req, res, next) => {
  const userId = req.user?._id;
  if (!userId) {
    throw new ApiError(401, null, 'Unauthorized');
  }

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Order.countDocuments({ user: userId }),
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        orders,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 0,
      },
      'My orders fetched successfully',
    ),
  );
});

// GET /api/orders/:id
export const getOrderById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (!id) {
    throw new ApiError(400, null, 'Order id is required');
  }

  const order = await Order.findById(id);
  if (!order) {
    throw new ApiError(404, null, 'Order not found');
  }

  // admin sees all; middleware admin is not used here, so check role
  const isAdmin = req.user?.role === 'admin';
  if (!isAdmin && order.user.toString() !== req.user?._id?.toString()) {
    throw new ApiError(403, null, 'Forbidden');
  }

  return res
    .status(200)
    .json(new ApiResponse(200, order, 'Order fetched successfully'));
});

// PUT /api/orders/:id/status
export const updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    throw new ApiError(400, null, 'status is required');
  }

  const order = await Order.findById(id);
  if (!order) {
    throw new ApiError(404, null, 'Order not found');
  }

  const from = order.status;
  const allowed = statusTransitions[from] || [];
  if (!allowed.includes(status)) {
    throw new ApiError(
      400,
      null,
      `Invalid status transition from '${from}' to '${status}'`,
    );
  }

  order.status = status;
  if (status === 'delivered') {
    order.deliveredAt = new Date();
  }
  if (status === 'cancelled') {
    order.cancelledAt = new Date();
    order.cancelReason = req.body.cancelReason || order.cancelReason;
  }
  await order.save();

  return res
    .status(200)
    .json(new ApiResponse(200, order, 'Order status updated successfully'));
});

export const cancelMyOrder = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  
  const order = await Order.findById(id);
  if (!order) {
    throw new ApiError(404, null, 'Order not found');
  }
  
  if (order.user.toString() !== req.user?._id?.toString()) {
    throw new ApiError(403, null, 'Forbidden');
  }
  
  if (order.status !== 'pending') {
    throw new ApiError(400, null, 'Only pending orders can be cancelled');
  }
  
  order.status = 'cancelled';
  order.cancelledAt = new Date();
  order.cancelReason =  'Cancelled by user';
  await order.save();
  
  return res
    .status(200)
    .json(new ApiResponse(200, order, 'Order cancelled successfully'));
});

// GET /api/orders/admin/all
export const getAdminOrders = asyncHandler(async (req, res, next) => {
  const { status } = req.query;

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const filter = status ? { status } : {};

  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Order.countDocuments(filter),
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        orders,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 0,
      },
      'Admin orders fetched successfully',
    ),
  );
});

// GET /api/orders/admin/dashboard
export const getAdminDashboardStats = asyncHandler(async (req, res, next) => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  const [orders, totalUsers, lowStockProducts, recentOrders] =
    await Promise.all([
      Order.find({}).lean(),
      User.countDocuments({}),
      Product.find({ stock: { $lte: 5 } })
        .sort({ stock: 1 })
        .limit(5)
        .select('name stock')
        .lean(),
      Order.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('user', 'name')
        .lean(),
    ]);

  const ordersByStatus = {
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  };

  orders.forEach((order) => {
    if (ordersByStatus[order.status] !== undefined) {
      ordersByStatus[order.status] += 1;
    }
  });

  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalPrice || 0),
    0,
  );

  const ordersToday = orders.filter((order) => {
    const createdAt = new Date(order.createdAt);
    return createdAt >= startOfToday && createdAt <= endOfToday;
  }).length;

  const newUsersToday = await User.countDocuments({
    createdAt: { $gte: startOfToday, $lte: endOfToday },
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        metrics: {
          totalRevenue,
          totalOrders: orders.length,
          ordersToday,
          totalUsers,
          newUsersToday,
          ordersByStatus,
          lowStockProducts,
        },
        recentOrders,
      },
      'Admin dashboard data fetched successfully',
    ),
  );
});
