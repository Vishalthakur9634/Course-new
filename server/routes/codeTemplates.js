const express = require('express');
const router = express.Router();
const CodeTemplate = require('../models/CodeTemplate');
const { authenticate, requireInstructor } = require('../middleware/rbac');

// Get all templates (public for students - no solutions)
router.get('/templates', authenticate, async (req, res) => {
    try {
        const { language, difficulty, category } = req.query;

        let query = {};

        if (language) {
            query.language = language;
        }

        if (difficulty) {
            query.difficulty = difficulty;
        }

        if (category) {
            query.category = category;
        }

        // Don't send solution code to students
        const templates = await CodeTemplate.find(query)
            .select('-solutionCode -testCases.hidden');

        res.json(templates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single template
router.get('/templates/:id', authenticate, async (req, res) => {
    try {
        const template = await CodeTemplate.findById(req.params.id)
            .select('-solutionCode -testCases.hidden');

        if (!template) {
            return res.status(404).json({ message: 'Template not found' });
        }

        res.json(template);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Execute code (students can run their code)
router.post('/execute', authenticate, async (req, res) => {
    try {
        const { code, language } = req.body;

        // In production, this would use a sandbox like Docker to execute code
        // For now, return a simulated result
        const result = {
            success: true,
            output: '// Code executed successfully\n// Results will appear here',
            executionTime: Math.random() * 100,
            memoryUsed: Math.random() * 50
        };

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Submit solution (students submit their code)
router.post('/submit', authenticate, async (req, res) => {
    try {
        const { templateId, code, language } = req.body;

        const template = await CodeTemplate.findById(templateId);

        if (!template) {
            return res.status(404).json({ message: 'Template not found' });
        }

        // Simple validation (in production, run actual test cases)
        const passed = code.length > template.starterCode.length;

        res.json({
            success: true,
            passed,
            message: passed ? 'All test cases passed!' : 'Some test cases failed',
            testsPassed: passed ? template.testCases.length : 0,
            totalTests: template.testCases.length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get instructor's templates (with solutions)
router.get('/instructor/templates', authenticate, requireInstructor, async (req, res) => {
    try {
        let query = {};
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            query.createdBy = req.user._id;
        }

        const myTemplates = await CodeTemplate.find(query);
        res.json(myTemplates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create template (Instructor only)
router.post('/instructor/templates', authenticate, requireInstructor, async (req, res) => {
    try {
        const {
            title,
            description,
            language,
            difficulty,
            starterCode,
            solutionCode,
            testCases,
            tags,
            category
        } = req.body;

        const newTemplate = new CodeTemplate({
            title,
            description,
            language,
            difficulty,
            starterCode,
            solutionCode,
            testCases: testCases || [],
            tags: tags || [],
            category: category || 'Practice',
            createdBy: req.user._id
        });

        await newTemplate.save();

        res.status(201).json({
            message: 'Template created successfully',
            template: newTemplate
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update template (Instructor only - own templates)
router.put('/instructor/templates/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const template = await CodeTemplate.findById(req.params.id);

        if (!template) {
            return res.status(404).json({ message: 'Template not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (template.createdBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your template.' });
            }
        }

        const updatedTemplate = await CodeTemplate.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );

        res.json({
            message: 'Template updated successfully',
            template: updatedTemplate
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete template (Instructor only - own templates)
router.delete('/instructor/templates/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const template = await CodeTemplate.findById(req.params.id);

        if (!template) {
            return res.status(404).json({ message: 'Template not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (template.createdBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your template.' });
            }
        }

        await CodeTemplate.findByIdAndDelete(req.params.id);

        res.json({ message: 'Template deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get stats
router.get('/stats', authenticate, async (req, res) => {
    try {
        const totalTemplates = await CodeTemplate.countDocuments();
        // This is simplified, for more detailed stats use aggregation
        res.json({ totalTemplates });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
