const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const User = require('../models/User');
const Project = require('../models/Project');

// GET /api/search/suggestions?q=keyword
router.get('/suggestions', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);

        const regex = new RegExp(q, 'i');

        const [courses, instructors, projects] = await Promise.all([
            Course.find({ title: regex }).limit(5).select('title thumbnail instructorId').populate('instructorId', 'name'),
            User.find({ role: 'instructor', name: regex }).limit(3).select('name avatar'),
            Project.find({ title: regex }).limit(3).select('title thumbnail category')
        ]);

        const results = [
            ...courses.map(c => ({
                id: c._id,
                title: c.title,
                subtitle: c.instructorId?.name || 'Instructor',
                image: c.thumbnail,
                type: 'course',
                path: `/course/${c._id}`
            })),
            ...instructors.map(i => ({
                id: i._id,
                title: i.name,
                subtitle: 'Instructor',
                image: i.avatar,
                type: 'instructor',
                path: `/instructor/profile/${i._id}`
            })),
            ...projects.map(p => ({
                id: p._id,
                title: p.title,
                subtitle: p.category || 'Project',
                image: p.thumbnail,
                type: 'project',
                path: '/projects'
            }))
        ];

        res.json(results);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ message: 'Neural search failure', error: error.message });
    }
});

module.exports = router;
