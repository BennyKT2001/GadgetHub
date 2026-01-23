import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import asyncHandler from './asyncHandler.js';


//! PROTECT MIDDLEWARE
const protect = asyncHandler(async (req, res, next) => {
    let token;

    //! Get token from cookies
    token = req.cookies.jwt;

    if(token) {
        try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        next();
    } catch (error) {
        console.error(error);
        res.status(401);
        throw new Error('Not authorized, invalid token');
    }
    } else {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});


//! ADMIN MIDDLEWARE
const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as an admin');
    }
};


export { protect, admin };

//! THESE MIDDLEWARE FUNCTIONS CAN BE PASSED AND USED IN ROUTES FILE TO PROTECT CERTAIN ENDPOINTS AND RESTRICT ACCESS TO ADMIN USERS ONLY.