import mongoose from "mongoose";
import User from "../models/user.model.js";
import * as bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {name, email, password} = req.body;
        const existingUser = await User.findOne({email}, {session});
        if(existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            next(error);
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUsers = await User.create({name, email, password: hashedPassword}, {session});

        const token = jwt.sign({id: newUsers[0]._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

        await session.commitTransaction();

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {
                user: newUsers[0],
                token
            }
        });
    } catch (error) {
        await session.abortTransaction();
        next(error);
    } finally {
        await session.endSession();
    }
}

export const signIn = async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const existingUser = await User.findOne({email});

        if(!existingUser) {
            const error = new Error('User not found');
            error.statusCode = 404;
            next(error);
        }

        const isPasswordMatched = await bcryptjs.compare(password, existingUser.password);
        if(!isPasswordMatched) {
            const error = new Error('Invalid credentials');
            error.statusCode = 401;
            next(error);
        }

        const token = jwt.sign({id: existingUser._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

        res.status(200).json({
            success: true,
            message: 'User signed in successfully',
            data: {
                user: existingUser,
                token
            }
        });
    } catch (error) {
        next(error);
    }
}

export const signOut = async (req, res, next) => {
    try {
        res.clearCookie('token');
        res.status(200).json({
            success: true,
            message: 'User signed out successfully'
        });
    } catch (error) {
        next(error);
    }
}
