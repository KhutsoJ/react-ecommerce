import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import authUser from "../middleware/auth.js";
import { placeOrder, placeOrderPaystack, placeOrderRazorpay, placePayfastOrder, getAllOrders, getUserOrders, updateOrderStatus, verifyPaystack } from "../controllers/order.js";

const orderRouter = express.Router();

// Admin Features
orderRouter.post('/list', adminAuth, getAllOrders);
orderRouter.post('/status', adminAuth, updateOrderStatus);

// Payment Features
orderRouter.post('/place', authUser, placeOrder);
orderRouter.post('/paystack', authUser, placeOrderPaystack);
orderRouter.post('/razorpay', authUser, placeOrderRazorpay);
orderRouter.post('/payfast', authUser, placePayfastOrder);

// User Feature
orderRouter.post('/userorders', authUser, getUserOrders);

// Verify payment
orderRouter.post('/verifyPaystack', authUser, verifyPaystack);

export default orderRouter;