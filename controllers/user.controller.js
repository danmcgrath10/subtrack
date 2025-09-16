import User from "../models/user.model.js";
import * as bcryptjs from "bcryptjs";

export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            message: 'Users fetched successfully',
            data: users
        });
    } catch (error) {
        next(error);
    }
}

export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            next(error);
        }
        res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            data: user
        });
    } catch(error) {
        next(error);
    }
}

export const createUser = async (req, res, next) => {
    try {
        const {name, email, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            next(error);
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);
        const newUser = await User.create({name, email, password: hashedPassword});
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: newUser
        });
    } catch (error) {
        next(error);
    }
}

export const updateUser = async (req, res, next) => {
    try {
        const {name, email, password} = req.body;
        const user = await User.findById(req.params.id);
        if(!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            next(error);
        }

        user.name = name;
        user.email = email;
        if(password) {
            const salt = await bcryptjs.genSalt(10);
            user.password = await bcryptjs.hash(password, salt);
        }

        await user.save();
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            next(error);
        }

        await user.remove();
        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
        });
    } catch (error) {
        next(error);
    }
}