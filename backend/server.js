import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"

// ROUTERS
import userRouter from "./routes/user.js"
import productRouter from "./routes/product.js"
import cartRouter from "./routes/cart.js"
import orderRouter from "./routes/order.js"

// APP CONFIG
const app = express();
const port = process.env.PORT || 4000;

connectDB()
connectCloudinary()

// MIDDLEWARES
app.use(express.json());
app.use(cors());

// API ENDPOINTS
app.use('/api/user', userRouter);
app.use('/api/products', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.send("API IS WORKING");
})

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})


