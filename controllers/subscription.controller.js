import Subscription from "../models/subscription.model.js";
import {workflowClient} from "../config/upstash.js";

// Gets all subscriptions for a user
export const getAllSubscriptions = async (req, res, next) => {
    try {
        const subscriptions = await Subscription.find({user: req.user.id});
        // Error check
        if(!subscriptions) {
            const error = new Error('Subscriptions not found');
            error.statusCode = 404;
            next(error);
        }

        // Success
        res.status(200).json({
            success: true,
            message: 'Subscriptions fetched successfully',
            data: subscriptions
        });
    } catch (error) {
        next(error);
    }
}

// Gets a single subscription for a user
export const getSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findById(req.params.id);
        if(!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            next(error);
        }

        // Check to make sure user can view this
        if(subscription.user.toString() !== req.user.id) {
            const error = new Error('User not authorized');
            error.statusCode = 401;
            next(error);
        }

        res.status(200).json({
            success: true,
            message: 'Subscription fetched successfully',
            data: subscription
        });
    } catch (error) {
        next(error);
    }
}

// Creates a new subscription for a user
export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            user: req.user.id
        });

        // Schedule reminders
        const {workflowRunId} = await workflowClient.trigger({
            method: 'POST',
            url: `${process.env.SERVER_URL}/api/v1/workflows/subscription/reminder`,
            body: {
                subscriptionId: subscription._id,
            },
            headers: {
                'Content-Type': 'application/json'
            },
            retries: 0
        })

        res.status(201).json({
            success: true,
            message: 'Subscription created successfully',
            data: {
                subscription,
                workflowRunId
            }
        });
    } catch (error) {
        next(error);
    }
}

// Updates a subscription for a user
export const updateSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            next(error);
        }

        // Check to make sure user can change this
        if(subscription.user.toString() !== req.user.id) {
            const error = new Error('User not authorized');
            error.statusCode = 401;
            next(error);
        }

        res.status(200).json({
            success: true,
            message: 'Subscription updated successfully',
            data: subscription
        })
    } catch (error) {
        next(error);
    }
}

// Deletes a subscription for a user
export const deleteSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.findByIdAndDelete(req.params.id);
        if(!subscription) {
            const error = new Error('Subscription not found');
            error.statusCode = 404;
            next(error);
        }

        // Check to make sure user can delete this
        if(subscription.user.toString() !== req.user.id) {
            const error = new Error('User not authorized');
            error.statusCode = 401;
            next(error);
        }

        await subscription.remove();

        res.status(200).json({
            success: true,
            message: 'Subscription deleted successfully',
        });
    } catch (error) {
        next(error);
    }
}