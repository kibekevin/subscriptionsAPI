import { Router } from "express";
import { getAllUsers, getUserById } from "../controllers/user.controller.js";
import { authorize } from "../middlewares/auth.middleware.js";

const userRouter = Router();

//Define user routes here
userRouter.get('/', getAllUsers)

userRouter.get('/:id', authorize , getUserById)

userRouter.post('/', (req, res) => res.send({ message: 'Create user route'}))

userRouter.put('/:id', (req, res) => res.send({ message: 'Update user by ID route'}))

userRouter.delete('/id', (req, res) => res.send({ message: 'Delete user by ID route'}))


export default userRouter;