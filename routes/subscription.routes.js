import {Router} from 'express';
import {
    createSubscription, deleteSubscription,
    getAllSubscriptions,
    getSubscription,
    updateSubscription
} from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router();
// Subscription Routes
// GET /api/v1/subscriptions
subscriptionRouter.get('/', getAllSubscriptions);
// GET /api/v1/subscriptions/:id
subscriptionRouter.get('/:id', authorize, getSubscription);
// POST /api/v1/subscriptions
subscriptionRouter.post('/', authorize, createSubscription);
// PUT /api/v1/subscriptions/:id
subscriptionRouter.put('/:id', authorize, updateSubscription);
// DELETE /api/v1/subscriptions/:id
subscriptionRouter.delete('/:id', authorize, deleteSubscription);

export default subscriptionRouter;
