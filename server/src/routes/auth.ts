import { Router } from 'express';
import { getCurrentUser, createNewUser, authUser } from '../controllers/auth.js';
import { auth } from '../middleware/auth.js';

const authRouter = Router();

authRouter.post('/register', createNewUser);
authRouter.post('/login', authUser);
authRouter.get('/me', auth, getCurrentUser);

export { authRouter };