import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { getAssetUrl } from '../utils/urlUtils';
import { PlayCircle, BookOpen, Search, Filter, Clock, CheckCircle, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const MyLearning = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, in-progress, completed
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchMyCourses();
    }, []);

    const fetchMyCourses = async () => {
        try {
            const { data } = await api.get('/enrollment/my-courses');
            setCourses(data.filter(e => e && e.courseId).map(enrollment => ({
                ...enrollment.courseId,
                progress: enrollment.progress,
                lastAccessedAt: enrollment.lastAccessedAt
            })) || []);
        } catch (error) {
            console.error('Error fetching courses', error);
        } finally {
            setLoading(false);
        }
    };

    // Derived state
    const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100).sort((a, b) => new Date(b.lastAccessedAt) - new Date(a.lastAccessedAt));

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'all'
            ? true
            : filter === 'completed'
                ? course.progress === 100
                : course.progress < 100;
        return matchesSearch && matchesFilter;
    });

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white space-y-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Synchronizing Neural Archive...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-dark-bg pb-24 pt-24 px-4 md:px-10 max-w-[1600px] mx-auto font-inter overflow-x-hidden">

            {/* HEADER AREA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16"
            >
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Badge variant="primary" size="sm">Archive Access Verified</Badge>
                        <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(var(--brand-primary-rgb),0.8)]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase leading-none">
                        My <span className="text-brand-primary">Matrix-vault</span>
                    </h1>
                    <p className="text-[10px] md:text-xs font-black text-dark-muted uppercase tracking-[0.4em] opacity-50 flex items-center gap-2">
                        <Sparkles size={14} className="text-brand-primary" /> {courses.length} ACTIVE NEURAL PROTOCOLS ESTABLISHED
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="relative w-full sm:w-[320px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={18} />
                        <input
                            type="text"
                            placeholder="SEARCH FREQUENCIES..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-2 bg-[#141414] p-1.5 rounded-2xl border border-white/5 w-full sm:w-auto overflow-x-auto no-scrollbar">
                        {['all', 'in-progress', 'completed'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f
                                    ? 'bg-brand-primary text-dark-bg shadow-lg shadow-brand-primary/20'
                                    : 'text-dark-muted hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {f.replace('-', ' ')}
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* CONTINUE WATCHING - PREMIUM SHELF */}
            {inProgressCourses.length > 0 && filter === 'all' && !searchTerm && (
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-20"
                >
                    <div className="flex items-center justify-between mb-8 px-2">
                        <h2 className="text-xs font-black text-white uppercase tracking-[0.4em] flex items-center gap-3">
                            <span className="w-8 h-px bg-brand-primary" />
                            Resume Ops
                        </h2>
                    </div>
                    <div className="flex overflow-x-auto gap-6 pb-8 -mx-4 px-4 snap-x snap-mandatory no-scrollbar">
                        {inProgressCourses.slice(0, 5).map(course => (
                            <Link
                                to={`/course/${course._id}`}
                                key={`resume-${course._id}`}
                                className="min-w-[280px] md:min-w-[340px] snap-center group"
                            >
                                <Card padding="p-3" glass className="h-full border-white/5 group-hover:border-brand-primary/30 transition-all duration-500">
                                    <div className="aspect-video rounded-xl overflow-hidden relative mb-4">
                                        <img src={getAssetUrl(course.thumbnail)} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" alt="" />
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-14 h-14 bg-brand-primary rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform">
                                                <PlayCircle className="text-dark-bg" size={32} fill="currentColor" />
                                            </div>
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4 h-1.5 bg-white/10 rounded-full overflow-hidden backdrop-blur-md">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${course.progress}%` }}
                                                className="h-full bg-brand-primary shadow-[0_0_10px_rgba(255,161,22,0.6)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="px-2 space-y-1">
                                        <h3 className="text-xs md:text-sm font-black text-white uppercase tracking-tight leading-tight line-clamp-1 group-hover:text-brand-primary transition-colors">{course.title}</h3>
                                        <div className="flex items-center justify-between">
                                            <p className="text-[9px] text-brand-primary font-black uppercase tracking-widest">{Math.round(course.progress)}% COMPLETE</p>
                                            <ArrowRight size={14} className="text-white/20 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* MAIN GRID */}
            <div>
                <div className="flex items-center gap-4 mb-10 px-2 text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                    <div className="w-12 h-px bg-white/10" />
                    Archive Grid
                </div>

                {filteredCourses.length > 0 ? (
                    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredCourses.map((course, index) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    key={course._id}
                                >
                                    <Link to={`/course/${course._id}`} className="group h-full">
                                        <Card padding="p-0" className="h-full border-white/5 overflow-hidden group-hover:border-brand-primary/40 transition-all duration-500 shadow-2xl hover:shadow-brand-primary/10">
                                            <div className="aspect-video bg-dark-layer2 relative overflow-hidden">
                                                <img src={getAssetUrl(course.thumbnail)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-70 group-hover:opacity-100" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-90" />

                                                <div className="absolute top-4 right-4">
                                                    {course.progress === 100 ? (
                                                        <Badge variant="ghost" className="bg-green-500/20 text-green-500 border-green-500/30">
                                                            <CheckCircle size={10} className="mr-1" /> VALIDATED
                                                        </Badge>
                                                    ) : (
                                                        <Badge variant="secondary" className="bg-black/60 backdrop-blur-md">
                                                            {course.category || 'Domain'}
                                                        </Badge>
                                                    )}
                                                </div>

                                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${course.progress}%` }}
                                                        className={`h-full ${course.progress === 100 ? 'bg-green-500' : 'bg-brand-primary shadow-[0_0_15px_rgba(255,161,22,0.4)]'}`}
                                                    />
                                                </div>
                                            </div>

                                            <div className="p-6 flex flex-col h-[160px]">
                                                <h3 className="text-sm md:text-base font-black text-white uppercase italic tracking-tight leading-snug line-clamp-2 mb-4 group-hover:text-brand-primary transition-colors">
                                                    {course.title}
                                                </h3>

                                                <div className="mt-auto flex justify-between items-end border-t border-white/5 pt-4">
                                                    <div className="space-y-1">
                                                        <p className="text-[8px] text-dark-muted font-black uppercase tracking-[0.3em] opacity-40">SYNC PERCENTAGE</p>
                                                        <p className={`text-3xl font-black italic tracking-tighter ${course.progress === 100 ? 'text-green-500' : 'text-white'}`}>
                                                            {Math.round(course.progress)}%
                                                        </p>
                                                    </div>
                                                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-dark-bg transition-all duration-500 shadow-xl group-hover:shadow-brand-primary/20">
                                                        {course.progress === 100 ? <CheckCircle size={18} /> : <PlayCircle size={18} />}
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-32 space-y-8"
                    >
                        <div className="w-32 h-32 bg-white/5 rounded-[3rem] flex items-center justify-center relative group">
                            <div className="absolute inset-0 bg-brand-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            <BookOpen size={48} className="text-dark-muted group-hover:text-brand-primary transition-colors" />
                        </div>
                        <div className="text-center space-y-2">
                            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Archive Empty</h3>
                            <p className="text-dark-muted text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Initiate first neural protocol sequence</p>
                        </div>
                        <Button onClick={() => navigate('/browse')} icon={Zap}>Initialize Discovery</Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default MyLearning;
