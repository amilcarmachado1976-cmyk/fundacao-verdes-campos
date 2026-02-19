import express from 'express';
import { saveChatLog, getChatLogs } from '../controllers/chatLogController';
import { protect, admin } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/', saveChatLog);
router.get('/', protect, admin, getChatLogs);

export default router;
