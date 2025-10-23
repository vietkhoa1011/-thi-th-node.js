import mogoose from "mongoose";
import User from "../Model/userModel.js";

// Register a new user
export const registerUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const existingUser = await Course.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        const newUser = new Course({ email, password, role });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login user
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Course.findOne({ email, password });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        res.status(200).json({ message: "Login successful" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};