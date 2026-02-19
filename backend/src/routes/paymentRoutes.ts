import express from 'express';
import { initiatePayment, paymentWebhook, getMyPayments } from '../controllers/paymentController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/initiate', initiatePayment);
router.post('/webhook', paymentWebhook);
router.get('/my-payments', protect, getMyPayments);

export default router;
