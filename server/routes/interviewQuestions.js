const express = require('express');
const router = express.Router();
const InterviewQuestion = require('../models/InterviewQuestion');
const { authenticate, requireInstructor } = require('../middleware/rbac');

// Get questions (filtered by role/difficulty) - PUBLIC for students
router.get('/questions', authenticate, async (req, res) => {
    try {
        const { role, difficulty, category } = req.query;

        let query = {};

        if (role) {
            query.role = role;
        }

        if (difficulty) {
            query.difficulty = difficulty;
        }

        if (category) {
            query.category = category;
        }

        // Don't send ideal answer to students
        const questions = await InterviewQuestion.find(query)
            .select('-idealAnswer -evaluationCriteria');

        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single question
router.get('/questions/:id', authenticate, async (req, res) => {
    try {
        const question = await InterviewQuestion.findById(req.params.id)
            .select('-idealAnswer -evaluationCriteria');

        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        res.json(question);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all questions with full details (Instructor only)
router.get('/instructor/questions', authenticate, requireInstructor, async (req, res) => {
    try {
        let query = {};
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            query.createdBy = req.user._id;
        }

        const myQuestions = await InterviewQuestion.find(query);
        res.json(myQuestions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create question (Instructor only)
router.post('/instructor/questions', authenticate, requireInstructor, async (req, res) => {
    try {
        const {
            question,
            category,
            difficulty,
            role,
            idealAnswer,
            evaluationCriteria,
            tags
        } = req.body;

        const newQuestion = new InterviewQuestion({
            question,
            category,
            difficulty,
            role,
            idealAnswer,
            evaluationCriteria: evaluationCriteria || [],
            tags: tags || [],
            createdBy: req.user._id
        });

        await newQuestion.save();

        res.status(201).json({
            message: 'Question created successfully',
            question: newQuestion
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update question (Instructor only - own questions)
router.put('/instructor/questions/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const question = await InterviewQuestion.findById(req.params.id);

        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (question.createdBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your question.' });
            }
        }

        const updatedQuestion = await InterviewQuestion.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );

        res.json({
            message: 'Question updated successfully',
            question: updatedQuestion
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete question (Instructor only - own questions)
router.delete('/instructor/questions/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const question = await InterviewQuestion.findById(req.params.id);

        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (question.createdBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your question.' });
            }
        }

        await InterviewQuestion.findByIdAndDelete(req.params.id);

        res.json({ message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get stats
router.get('/stats', authenticate, async (req, res) => {
    try {
        const totalQuestions = await InterviewQuestion.countDocuments();
        res.json({ totalQuestions });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
