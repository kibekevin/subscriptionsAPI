import User from "../models/user.model.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";


export const signUp = async (req, res, next) => {
    //signup logic here
    

    try {
        const { name, email, password } = req.body 
        // Check if user already exists
        const existingUser = await User.findOne({ email: email})

        if (existingUser) {
            const error = new Error('User already exists with this email');
            error.status = 409;
            throw error;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const newUser = await User.create({
            name, email, password:hashedPassword
        });

        // Create a cookie or token here for authentication if needed
        const token = jwt.sign( { userId: newUser._id}, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        

        //Send response
        res.status(201).json({
            sussess: true,
            message: 'User created successfully',
            data: { token }, 
            user: newUser

        })


    } catch (error) {
        next(error);
    }
}



export const signIn = async (req, res, next) => {
    //signin logic here
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email: email });

        if (!user) {
            const error = new Error('Invalid email or password');
            error.status = 401;
            throw error;
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        // If password is invalid
        if (!isPasswordValid) {
            const error = new Error('Invalid email or password');
            error.status = 401; // Unauthorized
            throw error;
        }

        // Create JWT token
        const token = jwt.sign({ userId: user._id}, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        // Send response
        res.status(200).json({
            sussess: true,
            message: 'User signed in successfully',
            data: { token, user },
        })
        
    } catch (error) {
        next(error);
    }
}



export const signOut = (req, res, next) => {
    //signout logic here
}