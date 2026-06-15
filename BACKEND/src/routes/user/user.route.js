import { Router } from 'express';
import upload from '../../middlewares/mutler.middleware.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { loginUser, logoutUser, me, registerUser } from '../../controllers/user/User.controller.js';

const userRouter = Router();

userRouter.route('/register').post(upload.single('avatar'), registerUser);
userRouter.route('/login').post(loginUser);
userRouter.route('/logout').post(authMiddleware, logoutUser);
userRouter.route('/').get(authMiddleware,me)

export default userRouter;
