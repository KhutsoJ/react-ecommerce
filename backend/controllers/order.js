import Order from "../models/order.js";
import User from "../models/user.js";
import axios from "axios";

// Global Variables
const currency = 'ZAR';

// Get all orders on Admin Panel
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({});
        res.json({ success: true, orders });
    } catch (error) {
        console.log(`-----ERROR RETRIEVING ALL ORDER-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}

// Update status from Admin Panel
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        await Order.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: 'Status Updated' });
    } catch (error) {
        console.log(`-----ERROR UPDATING ORDER STATUS-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}

// Cash on Delivery Method
const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'cash-on-delivery',
            isPaymentComplete: false,
            date: Date.now(),
        }

        const newOrder = new Order(orderData);
        await newOrder.save();

        await User.findByIdAndUpdate(userId, { cartData: {} });
        res.json({ success: true, message: 'Order Placed' });

    } catch (error) {
        console.log(`-----ERROR PLACING ORDER-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}


const placeOrderPaystack = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;

        const user = await User.findById(userId);
        if (!user) return res.json({ success: false, message: 'User not found' });

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'Paystack',
            isPaymentComplete: false,
            date: Date.now(),
        }

        const newOrder = new Order(orderData);
        await newOrder.save();

        const response = await axios.post(
            'https://api.paystack.co/transaction/initialize',
            {
                email: user.email,
                amount: Math.round(amount * 100),
                currency: currency,
                callback_url: `${origin}/verify?orderId=${newOrder.id}`,
                metadata: { orderId: newOrder._id },
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        )

        res.json({ success: true, session_url: response.data.data.authorization_url })

    } catch (error) {
        console.log(`-----ERROR PLACING PAYSTACK ORDER-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}

// VERIFY PAYSTACK PAYMENT
const verifyPaystack = async (req, res) => {
    const { userId, reference, orderId } = req.body;

    try {
        const order = await Order.findById(orderId);
        if (!order) return res.json({ success: false, message: 'Order not found' });

        const response = await axios.get(
            `https://api.paystack.co/transaction/verify/${reference}`,
            {
                headers: {
                    Authorization: `Bearer: ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        );

        const payment = response.data.data;
        const isPaidInFull = payment.status === 'success' && payment.amount === Math.round(order.amount * 100);

        if (isPaidInFull) {
            await Order.findByIdAndUpdate(orderId, { isPaymentComplete: true });
            await User.findByIdAndUpdate(userId, { cartData: {} });
            res.json({ success: true });
        } else {
            await Order.findByIdAndDelete(orderId);
            res.json({ success: false });
        }
    } catch (error) {
        console.log(`-----ERROR VERIFYING PAYSTACK ORDER-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}

// Razorpay Method
const placeOrderRazorpay = async (req, res) => {

}

const placePayfastOrder = async (req, res) => {

}

// User order data for frontend
const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await Order.find({ userId })
        res.json({ success: true, orders });
    } catch (error) {
        console.log(`-----ERROR RETRIEVING USER ORDER-----\n${error}`);
        res.json({ success: false, message: error.message });
    }
}

export { getAllOrders, updateOrderStatus, placeOrder, placeOrderPaystack, placeOrderRazorpay, placePayfastOrder, getUserOrders, verifyPaystack };
