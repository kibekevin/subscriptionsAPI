import User from "../models/user.model.js";


// Get all users
export const getAllUsers = async (req, res, next) => {
    try {
        // Fetch all users from the database
        const users = await User.find();

        // Send response
        res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
            data: users
        })
    } catch (error) {
        next(error);
    }
}




// Get user by ID
export const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password'); // Exclude password field

        // If user not found
        if (!user) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }

        // Send response
        res.status(200).json({
            success: true,
            message: 'User retrieved successfully',
            data: user
        })
    } catch (error) {
        next(error);
    }
}