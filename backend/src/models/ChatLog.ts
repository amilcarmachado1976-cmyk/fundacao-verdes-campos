import mongoose from 'mongoose';

const chatLogSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: false, // Can be anonymous
        },
        sessionId: {
            type: String,
            required: true,
        },
        messages: [
            {
                role: {
                    type: String, // 'user' or 'bot'
                    required: true,
                },
                content: {
                    type: String,
                    required: true,
                },
                timestamp: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const ChatLog = mongoose.model('ChatLog', chatLogSchema);

export default ChatLog;
