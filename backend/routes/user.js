import express from "express";
import { login, register, adminLogin, logout } from "../controllers/user.js";

const userRouter = express.Router();

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.post('/admin', adminLogin)
userRouter.post('/logout', logout)

export default userRouter;
