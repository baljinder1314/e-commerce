import express from 'express';
import ApiError from './src/utils/ApiError.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());

app.get('/', (req, res) => {
  res.send('Welcome to E-commerce API');
});

//user routes
import userRouter from './src/routes/user/user.Route.js';
app.use('/user', userRouter);

//product routes
import productRouter from './src/routes/product/product.route.js';
app.use('/product', productRouter);

//order Routes
import orderRoute from './src/routes/order/order.route.js';
app.use('/orders', orderRoute);

app.use((req, res, next) => {
  return next(new ApiError(404, null, 'Route not found'));
});

app.use((err, req, res, next) => {
  const { stateCode = 500, message = 'something went wrong' } = err;
  return res.status(stateCode).json(new ApiError(stateCode, null, message));
});

export default app;
