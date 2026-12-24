import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Plus, Edit2, Trash2, Target, Award, X, Save, Loader2, Search, Filter } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

const InstructorQuestionBank = () => {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState(null);
    const [saving, setSaving] = useState(false);
    const [filterCategory, setFilterCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        question: '',
        category: 'technical',
        difficulty: 'Junior',
        role: 'Software Engineer',
        idealAnswer: '',
        evaluationCriteria: '',
        tags: ''
    });

    const roles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Product Manager', 'UX Designer', 'Data Scientist'];
    const difficulties = ['Junior', 'Mid-Level', 'Senior'];
    const categories = ['technical', 'behavioral'];

    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/interview-questions/instructor/questions');
            setQuestions(data);
        } catch (error) {
            console.error('Error fetching questions:', error);
            toast.error('Failed to load questions');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        const payload = {
            ...formData,
            evaluationCriteria: formData.evaluationCriteria.split(',').map(c => c.trim()).filter(Boolean),
            tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        };

        try {
            if (editingQuestion) {
                await api.put(`/interview-questions/instructor/questions/${editingQuestion.id}`, payload);
                toast.success('Question updated successfully');
            } else {
                await api.post('/interview-questions/instructor/questions', payload);
                toast.success('Question created successfully');
            }
            setShowModal(false);
            resetForm();
            fetchQuestions();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (question) => {
        setEditingQuestion(question);
        setFormData({
            question: question.question,
            category: question.category,
            difficulty: question.difficulty,
            role: question.role,
            idealAnswer: question.idealAnswer || '',
            evaluationCriteria: Array.isArray(question.evaluationCriteria) ? question.evaluationCriteria.join(', ') : '',
            tags: Array.isArray(question.tags) ? question.tags.join(', ') : ''
        });
        setShowModal(true);
    };

    const handleDelete = async (questionId) => {
        if (!window.confirm('Are you sure you want to delete this question?')) return;

        try {
            await api.delete(`/interview-questions/instructor/questions/${questionId}`);
            toast.success('Question deleted');
            fetchQuestions();
        } catch (error) {
            toast.error('Failed to delete question');
        }
    };

    const resetForm = () => {
        setFormData({
            question: '',
            category: 'technical',
            difficulty: 'Junior',
            role: 'Software Engineer',
            idealAnswer: '',
            evaluationCriteria: '',
            tags: ''
        });
        setEditingQuestion(null);
    };

    const filteredQuestions = questions.filter(q => {
        const matchesCategory = filterCategory === 'all' || q.category === filterCategory;
        const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.role.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-dark-bg">
                <Loader2 className="text-brand-primary animate-spin" size={48} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto">
            {/* Header */}
            <header className="flex justify-between items-start mb-12">
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center">
                            <Brain className="text-dark-bg" size={32} />
                        </div>
                        <div>
                            <Badge variant="primary">Interview Prep</Badge>
                            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase">
                                Question <span className="text-brand-primary">Bank</span>
                            </h1>
                        </div>
                    </div>
                    <p className="text-dark-muted">Manage interview questions for students</p>
                </div>

                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                >
                    ADD QUESTION
                </Button>
            </header>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="SEARCH QUESTIONS..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white text-[11px] font-black uppercase tracking-widest placeholder-dark-muted focus:outline-none focus:border-brand-primary/50 transition-all"
                    />
                </div>

                <div className="flex gap-3">
                    {['all', 'technical', 'behavioral'].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilterCategory(cat)}
                            className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${filterCategory === cat
                                ? 'bg-brand-primary text-dark-bg shadow-lg'
                                : 'bg-white/5 text-dark-muted hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Questions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredQuestions.length > 0 ? filteredQuestions.map((question) => (
                    <Card key={question.id} glass padding="p-8">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-2">
                                <Badge variant={question.category === 'technical' ? 'primary' : 'ghost'}>
                                    {question.category.toUpperCase()}
                                </Badge>
                                <Badge variant="ghost" className="text-[8px]">
                                    {question.difficulty}
                                </Badge>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(question)}
                                    className="p-2 bg-white/5 rounded-lg hover:bg-brand-primary/20 transition-colors"
                                >
                                    <Edit2 size={16} className="text-brand-primary" />
                                </button>
                                <button
                                    onClick={() => handleDelete(question.id)}
                                    className="p-2 bg-white/5 rounded-lg hover:bg-red-500/20 transition-colors"
                                >
                                    <Trash2 size={16} className="text-red-400" />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-lg font-black text-white mb-4 leading-tight">{question.question}</h3>

                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-dark-muted">
                                <Target size={14} className="text-brand-primary" />
                                <span className="font-bold">{question.role}</span>
                            </div>
                            {question.tags && question.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                    {question.tags.map((tag, idx) => (
                                        <span key={idx} className="px-2 py-1 bg-white/5 rounded text-[9px] font-bold text-dark-muted uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {question.idealAnswer && (
                            <div className="pt-4 border-t border-white/5">
                                <p className="text-xs font-bold text-dark-muted uppercase tracking-widest mb-2">Ideal Answer</p>
                                <p className="text-sm text-white/70 line-clamp-2">{question.idealAnswer}</p>
                            </div>
                        )}
                    </Card>
                )) : (
                    <div className="col-span-full text-center py-20">
                        <Brain size={64} className="text-dark-muted mx-auto mb-6 opacity-20" />
                        <h3 className="text-2xl font-black text-white mb-2">No Questions Yet</h3>
                        <p className="text-dark-muted mb-6">Create your first interview question</p>
                        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
                            ADD QUESTION
                        </Button>
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
                    <motion.form
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onSubmit={handleSubmit}
                        className="w-full max-w-3xl bg-dark-bg border border-white/10 rounded-3xl p-10 space-y-8 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center border-b border-white/5 pb-6">
                            <h2 className="text-3xl font-black text-white">
                                {editingQuestion ? 'Edit' : 'Create'} <span className="text-brand-primary">Question</span>
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10"
                            >
                                <X size={20} className="text-dark-muted" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-1">
                                <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-bold focus:outline-none focus:border-brand-primary/50"
                                    required
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat} className="bg-dark-bg">{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-1">
                                <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Difficulty</label>
                                <select
                                    value={formData.difficulty}
                                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-bold focus:outline-none focus:border-brand-primary/50"
                                    required
                                >
                                    {difficulties.map(diff => (
                                        <option key={diff} value={diff} className="bg-dark-bg">{diff}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-bold focus:outline-none focus:border-brand-primary/50"
                                    required
                                >
                                    {roles.map(role => (
                                        <option key={role} value={role} className="bg-dark-bg">{role}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Question</label>
                            <textarea
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white min-h-[100px] resize-none focus:outline-none focus:border-brand-primary/50 font-medium"
                                placeholder="What is your interview question?"
                                value={formData.question}
                                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Ideal Answer</label>
                            <textarea
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white min-h-[120px] resize-none focus:outline-none focus:border-brand-primary/50 font-medium"
                                placeholder="What would be an ideal answer?"
                                value={formData.idealAnswer}
                                onChange={(e) => setFormData({ ...formData, idealAnswer: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Evaluation Criteria (comma-separated)</label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-primary/50 font-medium"
                                placeholder="mentions key concepts, clear communication, real examples"
                                value={formData.evaluationCriteria}
                                onChange={(e) => setFormData({ ...formData, evaluationCriteria: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">Tags (comma-separated)</label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-brand-primary/50 font-medium"
                                placeholder="javascript, react, frontend"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            disabled={saving}
                            icon={saving ? Loader2 : Save}
                        >
                            {saving ? 'SAVING...' : editingQuestion ? 'UPDATE QUESTION' : 'CREATE QUESTION'}
                        </Button>
                    </motion.form>
                </div>
            )}
        </div>
    );
};

export default InstructorQuestionBank;
