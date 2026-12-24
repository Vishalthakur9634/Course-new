const mongoose = require('mongoose');

const nodeSchema = new mongoose.Schema({
    id: Number,
    title: String,
    status: {
        type: String,
        enum: ['locked', 'in-progress', 'completed'],
        default: 'locked'
    },
    level: Number
});

const skillTreeSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    icon: {
        type: String, // lucide icon name
        default: 'Box'
    },
    color: {
        type: String,
        default: 'brand-primary'
    },
    nodes: [nodeSchema]
}, { timestamps: true });

// Pre-validate middleware to generate id from title (Mongoose 9 compatible, runs before required check)
skillTreeSchema.pre('validate', function () {
    if (!this.id && this.title) {
        this.id = this.title
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s-]+/g, '-')
            .replace(/^-+|-+$/g, '');
        if (!this.id) this.id = 'skill-' + Math.random().toString(36).slice(2, 7);
    }
});

module.exports = mongoose.model('SkillTree', skillTreeSchema);
