import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const REVPAY_API_URL = process.env.REVPAY_API_URL || 'https://api.revpay.co.mz/v1';
const REVPAY_API_KEY = process.env.REVPAY_API_KEY;
const REVPAY_MERCHANT_ID = process.env.REVPAY_MERCHANT_ID;

/**
 * Service to handle RevPay Aggregator payments
 */
export const RevPayService = {
    /**
     * Initiate a Mobile Money payment (M-Pesa, e-Mola, mKesh)
     */
    async requestPayment(data: {
        amount: number;
        phoneNumber: string;
        provider: string; // mpesa, emola, mkesh
        reference: string;
        description: string;
    }) {
        try {
            // Logic for RevPay C2B (Customer to Business)
            // This is a typical transformation of our internal format to their API structure
            const payload = {
                merchant_id: REVPAY_MERCHANT_ID,
                amount: data.amount,
                phone: data.phoneNumber,
                method: data.provider,
                reference: data.reference,
                description: data.description,
                callback_url: `${process.env.BACKEND_URL}/api/payments/webhook`,
            };

            // In a real scenario, we would call axios.post with API Key in headers
            // const response = await axios.post(`${REVPAY_API_URL}/request`, payload, {
            //   headers: { 'Authorization': `Bearer ${REVPAY_API_KEY}` }
            // });
            // return response.data;

            // Mocking successful initiation
            console.log('RevPay API Call Simulated:', payload);
            return {
                success: true,
                transaction_id: `REV-${Date.now()}`,
                status: 'pending'
            };
        } catch (error) {
            console.error('RevPay Service Error:', error);
            throw new Error('Failed to communicate with RevPay');
        }
    },

    /**
     * Verify transaction status (Fallback if webhook fails)
     */
    async verifyStatus(transactionId: string) {
        // Call RevPay GET /status/${transactionId}
        return { status: 'completed' }; // Mock
    }
};
