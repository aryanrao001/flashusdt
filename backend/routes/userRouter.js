import express from "express";
import { loginUser, logoutUser, registerUser, verifyUser } from "../controllers/userController.js";


const userRouter = express.Router();

userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/verify-user",verifyUser);
userRouter.post("/logout",logoutUser);

export default userRouter;