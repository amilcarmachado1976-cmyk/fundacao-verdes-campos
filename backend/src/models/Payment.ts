import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: false,
        },
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: 'MZN',
        },
        provider: {
            type: String, // 'm-pesa', 'e-mola', 'm-kesh', 'bank_transfer'
            required: true,
        },
        phoneNumber: {
            type: String,
            required: function (this: any) {
                return this.provider !== 'bank_transfer';
            },
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'cancelled'],
            default: 'pending',
        },
        transactionReference: {
            type: String,
            unique: true,
            sparse: true,
        },
        externalReference: {
            type: String,
            unique: true,
            sparse: true,
        },
        description: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
