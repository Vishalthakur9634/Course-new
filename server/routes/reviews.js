const express = require('express');
const Review = require('../models/Review');
const Course = require('../models/Course');
const router = express.Router();

const { authenticate } = require('../middleware/rbac');

// Get Reviews for a Course (Public)
router.get('/:courseId', async (req, res) => {
    try {
        const reviews = await Review.find({ course: req.params.courseId })
            .populate('user', 'name avatar')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching reviews', error: error.message });
    }
});

// Get My Reviews
router.get('/my/all', authenticate, async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.user._id })
            .populate('course', 'title thumbnail')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching my reviews', error: error.message });
    }
});

// Add a Review
router.post('/', authenticate, async (req, res) => {
    try {
        const { courseId, rating, comment } = req.body;
        const userId = req.user._id;

        const review = new Review({
            user: userId,
            course: courseId,
            rating,
            comment
        });

        await review.save();

        // Populate user details for immediate display
        await review.populate('user', 'name avatar');

        res.status(201).json(review);
    } catch (error) {
        // Handle duplicate review error
        if (error.code === 11000) {
            return res.status(400).json({ message: 'You have already reviewed this course' });
        }
        res.status(500).json({ message: 'Error adding review', error: error.message });
    }
});

// Delete a Review (author or admin/superadmin)
router.delete('/:reviewId', authenticate, async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        const isOwner = review.user.toString() === req.user._id.toString();
        const isAdmin = ['admin', 'superadmin'].includes(req.user.role);
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ message: 'Not authorized to delete this review' });
        }

        await Review.findByIdAndDelete(req.params.reviewId);
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting review', error: error.message });
    }
});

module.exports = router;
