import {Router} from 'express';
import {createUser, deleteUser, getAllUsers, getUser, updateUser} from '../controllers/user.controller.js';
import authorize from "../middlewares/auth.middleware.js";

const userRouter = Router();
// User Routes
// GET /api/v1/users
userRouter.get('/', getAllUsers);
// GET /api/v1/users/:id
userRouter.get('/:id', getUser, authorize);
// POST /api/v1/users
userRouter.post('/', createUser);
// PUT /api/v1/users/:id
userRouter.put('/:id', updateUser, authorize);
// DELETE /api/v1/users/:id
userRouter.delete('/:id', deleteUser, authorize);

export default userRouter;
