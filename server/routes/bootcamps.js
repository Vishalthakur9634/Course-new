const express = require('express');
const router = express.Router();
const BootcampCohort = require('../models/BootcampCohort');
const { authenticate, requireInstructor } = require('../middleware/rbac');

// Get all cohorts (public - students can view)
router.get('/cohorts', authenticate, async (req, res) => {
    try {
        const cohorts = await BootcampCohort.find({ status: 'active' })
            .populate('instructorId', 'name avatar');
        res.json(cohorts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get cohort by ID
router.get('/cohorts/:id', authenticate, async (req, res) => {
    try {
        const cohort = await BootcampCohort.findById(req.params.id)
            .populate('instructorId', 'name avatar');
        if (!cohort) {
            return res.status(404).json({ message: 'Cohort not found' });
        }
        res.json(cohort);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create cohort (instructor/admin only)
router.post('/cohorts', authenticate, requireInstructor, async (req, res) => {
    try {
        const {
            title,
            description,
            startDate,
            durationWeeks,
            schedule,
            price,
            maxStudents,
            curriculum
        } = req.body;

        const newCohort = new BootcampCohort({
            instructorId: req.user._id,
            title,
            description,
            startDate,
            durationWeeks,
            schedule,
            price,
            maxStudents,
            curriculum: curriculum || []
        });

        await newCohort.save();

        res.status(201).json({
            message: 'Cohort created successfully',
            cohort: newCohort
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update cohort (instructor/admin only)
router.put('/cohorts/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const cohort = await BootcampCohort.findById(req.params.id);

        if (!cohort) {
            return res.status(404).json({ message: 'Cohort not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (cohort.instructorId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your cohort.' });
            }
        }

        const updatedCohort = await BootcampCohort.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );

        res.json({
            message: 'Cohort updated successfully',
            cohort: updatedCohort
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete cohort (instructor/admin only)
router.delete('/cohorts/:id', authenticate, requireInstructor, async (req, res) => {
    try {
        const cohort = await BootcampCohort.findById(req.params.id);

        if (!cohort) {
            return res.status(404).json({ message: 'Cohort not found' });
        }

        // Check ownership
        if (req.user.role !== 'superadmin' && req.user.role !== 'admin') {
            if (cohort.instructorId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Access denied. Not your cohort.' });
            }
        }

        await BootcampCohort.findByIdAndDelete(req.params.id);

        res.json({ message: 'Cohort deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Student enrolls in cohort
router.post('/cohorts/:id/enroll', authenticate, async (req, res) => {
    try {
        const cohort = await BootcampCohort.findById(req.params.id);

        if (!cohort) {
            return res.status(404).json({ message: 'Cohort not found' });
        }

        if (cohort.enrolledStudents >= cohort.maxStudents) {
            return res.status(400).json({ message: 'Cohort is full' });
        }

        // TODO: Actually handle enrollment record in a separate model if needed
        cohort.enrolledStudents += 1;
        await cohort.save();

        res.json({
            message: 'Successfully enrolled in cohort',
            cohort
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get instructor's cohorts
router.get('/my-cohorts', authenticate, requireInstructor, async (req, res) => {
    try {
        const myCohorts = await BootcampCohort.find({
            instructorId: req.user._id
        });

        res.json(myCohorts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
