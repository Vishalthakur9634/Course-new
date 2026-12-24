import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Map, TrendingUp, Award, Clock, BookOpen, CheckCircle,
    Lock, Star, Target, Plus, Search, ArrowRight,
    PlayCircle, Users, BarChart3, Zap, Rocket, Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const LearningPaths = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [paths, setPaths] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const canCreate = ['instructor', 'admin', 'superadmin'].includes(user.role);

    const categories = ['all', 'development', 'data-science', 'design', 'business', 'marketing'];

    useEffect(() => {
        fetchPaths();
    }, []);

    const fetchPaths = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/learning-paths');
            setPaths(data);
        } catch (error) {
            console.error('Error fetching paths:', error);
            toast.error('Failed to load learning paths');
        } finally {
            setLoading(false);
        }
    };

    const handleStartPath = async (pathId) => {
        try {
            await api.post(`/learning-paths/enroll/${pathId}`);
            toast.success('Mission Initialized: Learning Path Active');
            fetchPaths();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to initialize mission');
        }
    };

    const handleUnenroll = async (pathId) => {
        try {
            await api.post(`/learning-paths/unenroll/${pathId}`);
            toast.success('Mission Aborted: Path Deactivated');
            fetchPaths();
        } catch (error) {
            toast.error('Failed to abort mission');
        }
    };
    const handleNodeClick = (node) => {
        if (node.status === 'locked') {
            toast.error(`Protocol Restricted: Complete previous modules to unlock ${node.label}`);
        } else {
            toast.success(`Accessing ${node.label} curriculum repository...`);
        }
    };

    const handleContinuePath = (path) => {
        if (!path.courses || path.courses.length === 0) {
            toast.error('No courses indexed for this path');
            return;
        }
        toast.success(`Resuming Mission: ${path.title}`);
        navigate(`/courses`);
    };

    const myPaths = paths.filter(p => p.progress > 0);
    const recommendedPaths = paths.filter(p => !p.progress || p.progress === 0);

    const stats = [
        { label: 'Active Paths', value: myPaths.length, icon: Map },
        { label: 'Avg Progress', value: `${Math.round(myPaths.reduce((acc, p) => acc + p.progress, 0) / (myPaths.length || 1))}%`, icon: CheckCircle },
        { label: 'Total Paths', value: paths.length, icon: Target },
        { label: 'Completed', value: myPaths.filter(p => p.progress === 100).length, icon: Award }
    ];

    const filteredPaths = paths.filter(path => {
        const matchesCategory = selectedCategory === 'all' || path.category === selectedCategory;
        const matchesSearch = path.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (path.description && path.description.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-purple-500/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Loading Paths...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 relative overflow-hidden max-w-[1600px] mx-auto">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.05)_0%,transparent_50%)]" />
                <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] bg-purple-500/5 rounded-full blur-[120px] animate-pulse" />
            </div>

            <div className="relative z-10 space-y-16">
                {/* Header */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/20">
                                <Map className="text-white" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary" className="bg-purple-500/10 text-purple-500 border-purple-500/20">Guided Learning</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Paths.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Structured learning journeys designed to take you from beginner to mastery.
                        </p>
                    </div>

                    {canCreate && (
                        <Button
                            variant="primary"
                            icon={Plus}
                            onClick={() => navigate('/instructor/learning-paths')}
                        >
                            CREATE PATH
                        </Button>
                    )}
                </header>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-8" className="border-white/5 hover:border-purple-500/20 transition-all flex flex-col justify-between h-32 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={60} />
                            </div>
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.2em]">{stat.label}</p>
                                <stat.icon size={16} className="text-purple-500" />
                            </div>
                            <p className="text-4xl font-black text-white tracking-tighter mt-auto">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                {/* Quest Map Visualization */}
                <Card glass padding="p-12" className="border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />

                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                            <Target size={24} className="text-purple-500" />
                            ACTIVE QUEST MAP
                        </h2>
                        <div className="flex items-center gap-4 text-xs font-bold text-dark-muted">
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500" /> COMPLETED</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> IN PROGRESS</span>
                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white/10" /> LOCKED</span>
                        </div>
                    </div>

                    <div className="relative h-64 flex items-center justify-around z-10">
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.3))' }}>
                            <path d="M 100 200 Q 300 100 500 200 T 900 200" fill="none" stroke="url(#line-gradient)" strokeWidth="4" strokeDasharray="12,12" />
                            <defs>
                                <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#a855f7" />
                                    <stop offset="100%" stopColor="#3b82f6" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {[
                            { label: 'Foundation', status: myPaths.length > 0 ? 'done' : 'locked', icon: BookOpen },
                            { label: 'Intermediate', status: myPaths.some(p => p.progress > 30) ? 'active' : 'locked', icon: Star },
                            { label: 'Advanced', status: myPaths.some(p => p.progress > 70) ? 'active' : 'locked', icon: Zap },
                            { label: 'Mastery', status: myPaths.some(p => p.progress === 100) ? 'done' : 'locked', icon: Award }
                        ].map((node, i) => (
                            <div key={i} className="flex flex-col items-center gap-4 relative">
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    onClick={() => handleNodeClick(node)}
                                    className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center relative bg-dark-bg z-20 cursor-pointer ${node.status === 'done' ? 'border-purple-500 text-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]' :
                                        node.status === 'active' ? 'border-blue-500 text-blue-500 animate-pulse' :
                                            'border-white/10 text-white/10'
                                        }`}
                                >
                                    <node.icon size={32} />
                                    {node.status === 'done' && <CheckCircle size={16} className="absolute -top-2 -right-2 bg-dark-bg rounded-full text-green-500" />}
                                </motion.div>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${node.status === 'locked' ? 'text-white/10' : 'text-white'}`}>
                                    {node.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Search & Filters */}
                <div className="space-y-4">
                    <div className="relative group">
                        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-purple-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="SEARCH LEARNING PATHS..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-white text-[11px] font-black uppercase tracking-widest placeholder-dark-muted focus:outline-none focus:border-purple-500/50 transition-all"
                        />
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${selectedCategory === cat
                                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                                    : 'bg-white/5 text-dark-muted hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* My Active Paths */}
                {myPaths.length > 0 && (
                    <section className="space-y-8">
                        <div className="flex items-center gap-4">
                            <PlayCircle className="text-purple-500" size={24} />
                            <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">My Active Paths</h2>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {myPaths.map((path) => (
                                <Card key={path._id} glass padding="p-10" className="border-purple-500/30 hover:border-purple-500/60 transition-all relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[60px] group-hover:bg-purple-500/20 transition-all" />

                                    <div className="flex justify-between items-start mb-8 relative z-10">
                                        <Badge variant="primary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                            {path.progress}% COMPLETE
                                        </Badge>
                                        <div className="flex items-center gap-2">
                                            <Users size={14} className="text-dark-muted" />
                                            <span className="text-[10px] font-bold text-dark-muted uppercase tracking-widest">{path.enrolledCount || 0}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-black text-white mb-4 italic tracking-tighter uppercase leading-tight">{path.title}</h3>
                                    <p className="text-dark-muted text-sm mb-6 line-clamp-2">{path.description}</p>

                                    <div className="mb-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-bold text-dark-muted uppercase tracking-widest">Progress</span>
                                            <span className="text-sm font-black text-purple-500">{path.progress}%</span>
                                        </div>
                                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${path.progress}%` }}
                                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <Button
                                            variant="primary"
                                            className="flex-1"
                                            icon={PlayCircle}
                                            onClick={() => handleContinuePath(path)}
                                        >
                                            CONTINUE
                                        </Button>
                                        <Button variant="ghost" onClick={() => handleUnenroll(path._id)}>
                                            ABORT
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}

                {/* Discover Paths */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <Rocket className="text-purple-500" size={24} />
                        <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">
                            {myPaths.length > 0 ? 'Explore More Paths' : 'Recommended Paths'}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPaths.filter(p => !p.progress || p.progress === 0).map((path) => (
                            <Card key={path._id} glass padding="p-10" className="border-white/5 hover:border-purple-500/40 transition-all flex flex-col h-full relative group overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-purple-500/10 transition-all" />

                                <div className="flex justify-between items-start mb-6 relative z-10">
                                    <Badge variant="ghost" className="text-[8px]">{path.difficulty?.toUpperCase() || 'INTERMEDIATE'}</Badge>
                                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                                </div>

                                <h3 className="text-2xl font-black text-white mb-4 italic tracking-tighter uppercase leading-tight group-hover:text-purple-500 transition-colors">{path.title}</h3>
                                <p className="text-dark-muted text-sm mb-auto line-clamp-3">{path.description}</p>

                                <div className="mt-8 space-y-4 pt-6 border-t border-white/5">
                                    <div className="flex items-center justify-between text-[10px] font-bold text-dark-muted uppercase tracking-widest">
                                        <div className="flex items-center gap-2">
                                            <BookOpen size={14} />
                                            <span>{path.courses?.length || 0} Courses</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users size={14} />
                                            <span>{path.enrolledCount || 0} Enrolled</span>
                                        </div>
                                    </div>

                                    <Button
                                        variant="primary"
                                        className="w-full"
                                        icon={ArrowRight}
                                        onClick={() => handleStartPath(path._id)}
                                    >
                                        START PATH
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {filteredPaths.filter(p => !p.progress || p.progress === 0).length === 0 && (
                        <div className="text-center py-32 bg-white/[0.02] rounded-3xl border-2 border-dashed border-white/5">
                            <Map size={64} className="text-dark-muted mx-auto mb-6 opacity-10" />
                            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-3">No Paths Found</h3>
                            <p className="text-dark-muted text-[11px] font-medium uppercase tracking-widest opacity-60">Try different filters</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default LearningPaths;
