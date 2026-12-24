const mongoose = require('mongoose');

const bootcampCohortSchema = new mongoose.Schema({
    instructorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    durationWeeks: {
        type: Number,
        required: true
    },
    schedule: {
        type: mongoose.Schema.Types.Mixed, // e.g., {day: 'Mon', time: '18:00'} or array of sessions
        default: {}
    },
    price: {
        type: Number,
        default: 0
    },
    maxStudents: {
        type: Number,
        default: 50
    },
    enrolledStudents: {
        type: Number,
        default: 0
    },
    curriculum: [{
        week: Number,
        topic: String,
        description: String
    }],
    status: {
        type: String,
        enum: ['active', 'inactive', 'upcoming', 'completed'],
        default: 'active'
    }
}, { timestamps: true });

module.exports = mongoose.model('BootcampCohort', bootcampCohortSchema);
