import Subscription from '../models/subscription.model.js';


export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            user: req.user._id
        })

        res.status(201).json({
            success: true,
            message: 'Subscription created successfully' ,
            data: subscription
        });
    } catch (error) {
        next(error);
    }
} 



export const getUserSubscriptions = async (req, res, next) => {
    try {
        if (req.user._id.toString() !== req.params.userId) {
            const error = new Error('Unauthorized to access these subscriptions');
            error.status = 401; // Unauthorized
            throw error;
        }

        const subscriptions = await Subscription.find({ user: req.params.userId });

        res.status(200).json({
            success: true,
            data: subscriptions
        })
    } catch (error) {
        next(error);
    }
}