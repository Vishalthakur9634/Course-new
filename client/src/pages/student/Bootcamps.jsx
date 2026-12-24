import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap, Users, Calendar, Clock, Lock, ShieldCheck,
    Play, MessageSquare, Award, ArrowRight, Star,
    CheckCircle, Rocket, Flame, Globe, Sparkles, Activity, Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const Bootcamps = () => {
    const [filter, setFilter] = useState('all');
    const [bootcamps, setBootcamps] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const canCreate = ['instructor', 'admin', 'superadmin'].includes(user.role);

    useEffect(() => {
        fetchBootcamps();
    }, []);

    const fetchBootcamps = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/bootcamps/cohorts');
            setBootcamps(data);
        } catch (error) {
            console.error('Error fetching bootcamps:', error);
            toast.error('Failed to load bootcamps');
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (cohortId) => {
        try {
            await api.post(`/bootcamps/cohorts/${cohortId}/enroll`);
            toast.success('Enrollment successful!');
            fetchBootcamps();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Enrollment failed');
        }
    };

    const stats = [
        { label: 'Active Cohorts', value: bootcamps.filter(b => b.status === 'active').length.toString(), icon: Users, color: 'brand-primary' },
        { label: 'Available Slots', value: bootcamps.reduce((acc, b) => acc + (b.maxStudents - b.enrolledStudents), 0).toString(), icon: Activity, color: 'blue-500' },
        { label: 'Instructors', value: new Set(bootcamps.map(b => b.instructorId)).size.toString(), icon: Award, color: 'stellar-gold' },
        { label: 'Total Students', value: bootcamps.reduce((acc, b) => acc + b.enrolledStudents, 0).toString(), icon: Zap, color: 'brand-primary' }
    ];

    const enrolledBootcamps = bootcamps.filter(b => b.enrolled);
    const availableBootcamps = bootcamps.filter(b => !b.enrolled && b.status === 'active');

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Loading Cohorts...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-brand-primary/5 blur-[130px] rounded-full -ml-48 -mt-48 pointer-events-none" />

            <div className="relative z-10 space-y-16">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Flame className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">High Intensity Training</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Bootcamp <span className="text-brand-primary">Cohorts.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Intensive, cohort-based programs designed for rapid skill acquisition and career transformation.
                        </p>
                    </div>

                    {/* INSTRUCTOR ONLY: Create Cohort Button */}
                    {canCreate && (
                        <Button
                            variant="primary"
                            icon={Plus}
                            onClick={() => navigate('/instructor/bootcamp-manager')}
                        >
                            CREATE COHORT
                        </Button>
                    )}
                </header>

                {/* STATS */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-8" className="border-white/5 hover:border-brand-primary/20 transition-all flex flex-col justify-between h-32 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={60} />
                            </div>
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.2em]">{stat.label}</p>
                                <stat.icon size={16} className={`text-${stat.color}`} />
                            </div>
                            <p className="text-4xl font-black text-white tracking-tighter mt-auto">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                {/* MY ENROLLMENTS */}
                {enrolledBootcamps.length > 0 && (
                    <section className="space-y-8">
                        <div className="flex items-center gap-4">
                            <CheckCircle className="text-green-400" size={24} />
                            <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">My Bootcamps</h2>
                        </div>
                        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {enrolledBootcamps.map((bootcamp) => (
                                <motion.div key={bootcamp.id} variants={itemVariants}>
                                    <Card glass padding="p-10" className="border-brand-primary/30 hover:border-brand-primary/60 transition-all relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-[60px] group-hover:bg-brand-primary/20 transition-all" />

                                        <div className="flex justify-between items-start mb-8 relative z-10">
                                            <Badge variant="primary" className="bg-green-500/20 text-green-400 border-green-500/30">
                                                <CheckCircle size={12} className="mr-1" /> ENROLLED
                                            </Badge>
                                            {bootcamp.nextLive === 'Live Now' && (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                    <span className="text-red-500 text-[8px] font-black uppercase tracking-widest">LIVE NOW</span>
                                                </div>
                                            )}
                                        </div>

                                        <h3 className="text-2xl font-black text-white mb-4 italic tracking-tighter uppercase leading-tight">{bootcamp.title}</h3>
                                        <p className="text-dark-muted text-sm mb-6">Instructor: {bootcamp.instructorName || bootcamp.instructor}</p>

                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            <div>
                                                <p className="text-[8px] font-black text-dark-muted uppercase tracking-[0.3em] mb-1">Start Date</p>
                                                <p className="text-white font-black text-sm">{new Date(bootcamp.startDate).toLocaleDateString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-[8px] font-black text-dark-muted uppercase tracking-[0.3em] mb-1">Duration</p>
                                                <p className="text-white font-black text-sm">{bootcamp.durationWeeks} Weeks</p>
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            icon={Play}
                                            onClick={() => navigate('/live')}
                                        >
                                            JUMP IN
                                        </Button>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>
                )}

                {/* DISCOVER COHORTS */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <Rocket className="text-brand-primary" size={24} />
                        <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">
                            {enrolledBootcamps.length > 0 ? 'Explore More Cohorts' : 'Available Cohorts'}
                        </h2>
                    </div>

                    {/* Filters */}
                    <div className="flex gap-4">
                        {['all', 'dev', 'ai', 'design'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${filter === f
                                        ? 'bg-brand-primary text-dark-bg'
                                        : 'bg-white/5 text-dark-muted hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {availableBootcamps.length > 0 ? availableBootcamps.map((bootcamp) => (
                            <motion.div key={bootcamp.id} variants={itemVariants}>
                                <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all flex flex-col h-full relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                    <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                                        {bootcamp.tags?.map((tag, idx) => (
                                            <Badge key={idx} variant="ghost" className="text-[8px]">{tag}</Badge>
                                        )) || <Badge variant="ghost" className="text-[8px]">COHORT</Badge>}
                                    </div>

                                    <h3 className="text-2xl font-black text-white mb-4 italic tracking-tighter uppercase leading-tight group-hover:text-brand-primary transition-colors">{bootcamp.title}</h3>
                                    <p className="text-dark-muted text-sm mb-auto">by {bootcamp.instructorName || bootcamp.instructor}</p>

                                    <div className="mt-8 space-y-4 pt-6 border-t border-white/5">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                                                <span className="text-white font-black text-sm">{bootcamp.rating || '4.9'}</span>
                                            </div>
                                            <span className="text-2xl font-black text-brand-primary">${bootcamp.price || '199'}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-[10px] font-bold text-dark-muted uppercase tracking-widest">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                <span>{new Date(bootcamp.startDate).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Users size={14} />
                                                <span>{bootcamp.enrolledStudents}/{bootcamp.maxStudents}</span>
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            icon={ArrowRight}
                                            onClick={() => handleEnroll(bootcamp.id)}
                                            disabled={bootcamp.enrolledStudents >= bootcamp.maxStudents}
                                        >
                                            {bootcamp.enrolledStudents >= bootcamp.maxStudents ? 'COHORT FULL' : 'RSVP NOW'}
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        )) : (
                            <div className="col-span-full text-center py-32 bg-white/[0.02] rounded-3xl border-2 border-dashed border-white/5">
                                <Flame size={64} className="text-dark-muted mx-auto mb-6 opacity-10" />
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-3">No Cohorts Available</h3>
                                <p className="text-dark-muted text-[11px] font-medium uppercase tracking-widest opacity-60">Check back soon for new programs</p>
                            </div>
                        )}
                    </motion.div>
                </section>
            </div>
        </div>
    );
};

export default Bootcamps;
