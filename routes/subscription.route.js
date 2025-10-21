import { Router } from "express";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";
import { authorize } from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router();

//Define subscription routes 
subscriptionRouter.get('/', (req, res) => res.send({ message: 'Get all subscription route'}))

subscriptionRouter.get('/:id', (req, res) => res.send({ message: 'Get subscription by ID route'}))

subscriptionRouter.post('/', authorize , createSubscription)

subscriptionRouter.put('/:id', (req, res) => res.send({ message: 'Update subscription by ID route'}))

subscriptionRouter.delete('/:id', (req, res) => res.send({ message: 'Delete subscription by ID route'}))

subscriptionRouter.get('/user/:userId', authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ message: 'Cancel subscription by ID route'}))

subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ message: 'Get upcoming renewals routes'}))


export default subscriptionRouter;