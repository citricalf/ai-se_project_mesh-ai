import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createMessage } from '../controllers/messages.js';
import {
    createChat,
    deleteChat,
    getChat,
    listChats,
} from '../controllers/chats.js';

const chatsRouter = Router();

chatsRouter.use(auth);

chatsRouter.get('/', listChats);
chatsRouter.post('/', createChat);
chatsRouter.get('/:id', getChat);
chatsRouter.delete('/:id', deleteChat);
chatsRouter.post('/:id/messages', createMessage);

export { chatsRouter };
