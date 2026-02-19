import { Request, Response } from 'express';
import Payment from '../models/Payment';
import { RevPayService } from '../config/paymentService';

// @desc    Initiate a mobile money payment
// @route   POST /api/payments/initiate
// @access  Public/Private
export const initiatePayment = async (req: Request, res: Response) => {
    const { amount, provider, phoneNumber, description, userId } = req.body;

    try {
        // 1. Create a pending payment record in our DB
        const payment = await Payment.create({
            userId,
            amount,
            provider,
            phoneNumber,
            description,
            status: 'pending',
        });

        // 2. Call RevPay Service
        const response = await RevPayService.requestPayment({
            amount,
            phoneNumber,
            provider,
            reference: (payment._id as any).toString(),
            description: description || 'Doação/Pagamento Fundação Verdes Campos'
        });

        if (response.success) {
            payment.externalReference = response.transaction_id;
            await payment.save();

            res.status(201).json({
                message: 'Payment initiated',
                paymentId: payment._id,
                externalReference: payment.externalReference,
            });
        } else {
            payment.status = 'failed';
            await payment.save();
            res.status(400).json({ message: 'Aggregator failed to initiate payment' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: (error as Error).message });
    }
};

// @desc    Webhook for aggregator payment confirmation
// @route   POST /api/payments/webhook
// @access  Public (should be protected by IP or Secret)
export const paymentWebhook = async (req: Request, res: Response) => {
    const { externalReference, status, transactionReference } = req.body;

    try {
        const payment = await Payment.findOne({ externalReference });

        if (!payment) {
            res.status(404).json({ message: 'Payment not found' });
            return;
        }

        if (status === 'success') {
            payment.status = 'completed';
            payment.transactionReference = transactionReference;
        } else {
            payment.status = 'failed';
        }

        await payment.save();
        res.status(200).json({ message: 'Webhook received' });
    } catch (error) {
        res.status(500).json({ message: 'Webhook processing error', error: (error as Error).message });
    }
};

// @desc    Get user payments
// @route   GET /api/payments/my-payments
// @access  Private
export const getMyPayments = async (req: any, res: Response) => {
    const payments = await Payment.find({ userId: req.user._id }).sort('-createdAt');
    res.json(payments);
};
