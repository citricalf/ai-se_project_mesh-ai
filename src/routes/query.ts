import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { query } from '../controllers/query.js';

const queryRouter = Router();

queryRouter.use(auth);

queryRouter.post('/', query);

export { queryRouter };
