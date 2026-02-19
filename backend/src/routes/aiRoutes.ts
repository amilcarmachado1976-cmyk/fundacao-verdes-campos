import express from 'express';
import { generateAIResponse } from '../services/aiService.js';

const router = express.Router();

// @desc    Get AI response
// @route   POST /api/ai/chat
// @access  Public
router.post('/chat', async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'A mensagem é obrigatória.' });
    }

    try {
        const aiResponse = await generateAIResponse(message, history || []);
        res.json({ response: aiResponse });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
