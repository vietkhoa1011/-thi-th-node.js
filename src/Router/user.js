import express from "express";
import {
    registerUser,
    loginUser

} from "../Controller/userController.js";
const User = express.Router();


User.post("/register", registerUser);
User.post("/login", loginUser);
export default User;