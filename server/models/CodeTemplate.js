const mongoose = require('mongoose');

const codeTemplateSchema = new mongoose.Schema({
    createdBy: {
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
    language: {
        type: String,
        required: true,
        lowercase: true
    },
    difficulty: {
        type: String,
        enum: ['Junior', 'Mid-Level', 'Senior', 'Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner'
    },
    starterCode: {
        type: String,
        required: true
    },
    solutionCode: {
        type: String,
        required: true
    },
    testCases: [{
        input: String,
        expectedOutput: String,
        description: String,
        hidden: { type: Boolean, default: false }
    }],
    tags: [{
        type: String
    }],
    category: {
        type: String,
        default: 'Practice'
    }
}, { timestamps: true });

module.exports = mongoose.model('CodeTemplate', codeTemplateSchema);
