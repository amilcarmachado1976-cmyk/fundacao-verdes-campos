import { Request, Response } from 'express';
import ChatLog from '../models/ChatLog';

// @desc    Save chatbot log
// @route   POST /api/chatlogs
// @access  Public
export const saveChatLog = async (req: Request, res: Response) => {
    const { userId, sessionId, messages } = req.body;

    try {
        let chatLog = await ChatLog.findOne({ sessionId });

        if (chatLog) {
            chatLog.messages = messages;
            await chatLog.save();
        } else {
            chatLog = await ChatLog.create({
                userId,
                sessionId,
                messages,
            });
        }

        res.status(201).json(chatLog);
    } catch (error) {
        res.status(400).json({ message: 'Error saving chat log', error: (error as Error).message });
    }
};

// @desc    Get all chat logs (Admin only)
// @route   GET /api/chatlogs
// @access  Private/Admin
export const getChatLogs = async (req: Request, res: Response) => {
    const logs = await ChatLog.find({}).populate('userId', 'name email').sort('-createdAt');
    res.json(logs);
};
