import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const authorize = async (req, res, next) => {
    try {
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        } else if(req.cookies.token) {
            token = req.cookies.token;
        }

        if(!token) {
            const error = new Error('Unauthorized');
            error.statusCode = 401;
            next(error);
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if(!user) {
            const error = new Error('User not authorized');
            error.statusCode = 401;
            next(error);
        }

        req.user = user;

        next();
    } catch (error) {
        next(error);
    }
}

export default authorize;
