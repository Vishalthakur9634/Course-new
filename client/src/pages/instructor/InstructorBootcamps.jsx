import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Plus, Edit2, Trash2, Users, Calendar, DollarSign, Clock, Save, X, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

const InstructorBootcamps = () => {
    const [cohorts, setCohorts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCohort, setEditingCohort] = useState(null);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startDate: '',
        durationWeeks: '',
        schedule: '',
        price: '',
        maxStudents: '',
        instructor: ''
    });

    useEffect(() => {
        fetchMyCohorts();
    }, []);

    const fetchMyCohorts = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/bootcamps/my-cohorts');
            setCohorts(data);
        } catch (error) {
            console.error('Error fetching cohorts:', error);
            toast.error('Failed to load cohorts');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editingCohort) {
                await api.put(`/bootcamps/cohorts/${editingCohort.id}`, formData);
                toast.success('Cohort updated successfully');
            } else {
                await api.post('/bootcamps/cohorts', formData);
                toast.success('Cohort created successfully');
            }
            setShowModal(false);
            resetForm();
            fetchMyCohorts();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (cohort) => {
        setEditingCohort(cohort);
        setFormData({
            title: cohort.title,
            description: cohort.description,
            startDate: cohort.startDate.split('T')[0],
            durationWeeks: cohort.durationWeeks,
            schedule: cohort.schedule || '',
            price: cohort.price,
            maxStudents: cohort.maxStudents,
            instructor: cohort.instructorName || cohort.instructor
        });
        setShowModal(true);
    };

    const handleDelete = async (cohortId) => {
        if (!window.confirm('Are you sure you want to delete this cohort?')) return;

        try {
            await api.delete(`/bootcamps/cohorts/${cohortId}`);
            toast.success('Cohort deleted');
            fetchMyCohorts();
        } catch (error) {
            toast.error('Failed to delete cohort');
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            startDate: '',
            durationWeeks: '',
            schedule: '',
            price: '',
            maxStudents: '',
            instructor: ''
        });
        setEditingCohort(null);
    };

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
                            <Flame className="text-dark-bg" size={32} />
                        </div>
                        <div>
                            <Badge variant="primary">Instruction Control</Badge>
                            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase">
                                My <span className="text-brand-primary">Cohorts</span>
                            </h1>
                        </div>
                    </div>
                    <p className="text-dark-muted">Manage your bootcamp cohorts</p>
                </div>

                <Button
                    variant="primary"
                    icon={Plus}
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                >
                    CREATE COHORT
                </Button>
            </header>

            {/* Cohorts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cohorts.length > 0 ? cohorts.map((cohort) => (
                    <Card key={cohort.id} glass padding="p-8">
                        <div className="flex justify-between items-start mb-6">
                            <Badge variant={cohort.status === 'active' ? 'primary' : 'ghost'}>
                                {cohort.status?.toUpperCase() || 'ACTIVE'}
                            </Badge>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(cohort)}
                                    className="p-2 bg-white/5 rounded-lg hover:bg-brand-primary/20 transition-colors"
                                >
                                    <Edit2 size={16} className="text-brand-primary" />
                                </button>
                                <button
                                    onClick={() => handleDelete(cohort.id)}
                                    className="p-2 bg-white/5 rounded-lg hover:bg-red-500/20 transition-colors"
                                >
                                    <Trash2 size={16} className="text-red-400" />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-xl font-black text-white mb-4">{cohort.title}</h3>

                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-dark-muted">
                                <Calendar size={16} className="text-brand-primary" />
                                <span>{new Date(cohort.startDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-dark-muted">
                                <Clock size={16} className="text-brand-primary" />
                                <span>{cohort.durationWeeks} weeks</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-dark-muted">
                                <Users size={16} className="text-brand-primary" />
                                <span>{cohort.enrolledStudents || 0}/{cohort.maxStudents} students</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-dark-muted">
                                <DollarSign size={16} className="text-brand-primary" />
                                <span>${cohort.price}</span>
                            </div>
                        </div>
                    </Card>
                )) : (
                    <div className="col-span-full text-center py-20">
                        <Flame size={64} className="text-dark-muted mx-auto mb-6 opacity-20" />
                        <h3 className="text-2xl font-black text-white mb-2">No Cohorts Yet</h3>
                        <p className="text-dark-muted mb-6">Create your first bootcamp cohort</p>
                        <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>
                            CREATE COHORT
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
                        className="w-full max-w-2xl bg-dark-bg border border-white/10 rounded-3xl p-10 space-y-8"
                    >
                        <div className="flex justify-between items-center border-b border-white/5 pb-6">
                            <h2 className="text-3xl font-black text-white">
                                {editingCohort ? 'Edit' : 'Create'} <span className="text-brand-primary">Cohort</span>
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
                            <Input
                                label="Cohort Title"
                                required
                                placeholder="Full Stack Bootcamp"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />

                            <Input
                                label="Instructor Name"
                                required
                                placeholder="Your Name"
                                value={formData.instructor}
                                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                            />

                            <Input
                                label="Start Date"
                                type="date"
                                required
                                value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            />

                            <Input
                                label="Duration (Weeks)"
                                type="number"
                                required
                                placeholder="12"
                                value={formData.durationWeeks}
                                onChange={(e) => setFormData({ ...formData, durationWeeks: e.target.value })}
                            />

                            <Input
                                label="Price (USD)"
                                type="number"
                                required
                                placeholder="199"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />

                            <Input
                                label="Max Students"
                                type="number"
                                required
                                placeholder="50"
                                value={formData.maxStudents}
                                onChange={(e) => setFormData({ ...formData, maxStudents: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-black text-dark-muted uppercase tracking-widest mb-3">
                                Description
                            </label>
                            <textarea
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white min-h-[120px] resize-none focus:outline-none focus:border-brand-primary/50"
                                placeholder="Describe your bootcamp program..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            disabled={saving}
                            icon={saving ? Loader2 : Save}
                        >
                            {saving ? 'SAVING...' : editingCohort ? 'UPDATE COHORT' : 'CREATE COHORT'}
                        </Button>
                    </motion.form>
                </div>
            )}
        </div>
    );
};

export default InstructorBootcamps;
