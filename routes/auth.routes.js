import {Router} from 'express';
import {signUp, signIn, signOut} from '../controllers/auth.controller.js';

const authRouter = Router();
// Auth Routes
// POST /api/v1/auth/sign-up
authRouter.post('/sign-up', signUp);
// POST /api/v1/auth/sign-in
authRouter.post('/sign-in', signIn);
// GET /api/v1/auth/sign-out
authRouter.get('/sign-out', signOut);

export default authRouter;