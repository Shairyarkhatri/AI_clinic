import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { Prompt } from '../models/Prompt.js';

const router = express.Router();

// Create prompt
router.post('/prompt', authMiddleware, async (req, res) => {
    try {
        const { promptText, responseText } = req.body;

        const prompt = new Prompt({
            user: req.user.id,
            promptText,
            responseText
        });

        await prompt.save();

        res.send('Prompt saved!');
    } catch (error) {
        res.status(500).send('Error saving prompt');
    }
});

// Get logged-in user prompts
router.get('/prompts', authMiddleware, async (req, res) => {
    try {
        const prompts = await Prompt.find({ user: req.user.id });
        res.json(prompts);
    } catch (error) {
        res.status(500).send('Error fetching prompts');
    }
});

export default router;