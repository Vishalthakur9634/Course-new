const mongoose = require('mongoose');

const interviewQuestionSchema = new mongoose.Schema({
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    question: {
        type: String,
        required: true
    },
    category: {
        type: String, // 'technical', 'behavioral'
        required: true,
        lowercase: true
    },
    difficulty: {
        type: String,
        enum: ['Junior', 'Mid-Level', 'Senior', 'Beginner', 'Intermediate', 'Advanced'],
        default: 'Junior'
    },
    role: {
        type: String,
        default: 'General'
    },
    idealAnswer: {
        type: String,
        required: true
    },
    evaluationCriteria: [{
        type: String
    }],
    tags: [{
        type: String
    }]
}, { timestamps: true });

module.exports = mongoose.model('InterviewQuestion', interviewQuestionSchema);
