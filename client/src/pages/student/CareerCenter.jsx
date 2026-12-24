import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase, FileText, User, TrendingUp, Download, Edit,
    Award, BookOpen, Target, Sparkles, Building2, Calendar,
    ArrowRight, MapPin, DollarSign, Clock, Layout, PieChart,
    Layers, Search, ShieldCheck, Zap, Globe, Bookmark
} from 'lucide-react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

const CareerCenter = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [jobs, setJobs] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/jobs');
            setJobs(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching career data:', error);
            toast.error('Neural synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const handleApply = (jobId) => {
        navigate(`/jobs?apply=${jobId}`);
    };

    const stats = [
        { label: 'Network Signals', value: user.applications?.length || 0, icon: Briefcase },
        { label: 'Neural Visibility', value: 142 + (user.xp % 100), icon: TrendingUp },
        { label: 'Validated Skills', value: user.skills?.length || 0, icon: ShieldCheck },
        { label: 'Credentials', value: user.certificatesCount || 0, icon: Award }
    ];

    const jobMatches = jobs.slice(0, 3).map(job => ({
        ...job,
        matchScore: 85 + Math.floor(Math.random() * 12),
        salary: job.salaryRange ? `$${job.salaryRange.min.toLocaleString()} - $${job.salaryRange.max.toLocaleString()}` : 'Negotiable'
    }));

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-5%] left-[-5%] w-[600px] h-[600px] bg-brand-primary/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20">
                    <div className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Target className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Career Core v2.0</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Career <span className="text-brand-primary">Center.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Orchestrate your professional trajectory through our elite recruitment and growth manifest.
                        </p>
                    </div>

                    <div className="flex bg-[#141414] p-2 rounded-2xl border border-white/5 w-full lg:w-auto">
                        {['overview', 'resume', 'portfolio', 'jobs'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 lg:flex-none px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-brand-primary text-dark-bg' : 'text-dark-muted hover:text-white'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </header>

                {/* STATS */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {stats.map((stat, idx) => (
                        <motion.div key={idx} variants={itemVariants}>
                            <Card glass padding="p-6" className="border-white/5 group hover:border-brand-primary/20 transition-all">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-dark-muted uppercase tracking-[0.3em] opacity-40">{stat.label}</p>
                                        <h4 className="text-3xl font-black text-white italic tracking-tighter group-hover:text-brand-primary transition-colors">{stat.value}</h4>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-dark-muted group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
                                        <stat.icon size={18} />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* MAIN CONTENT */}
                <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                        <motion.div
                            key="overview"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                        >
                            <Card glass padding="p-10" className="border-white/5 group hover:border-brand-primary/30 transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 text-brand-primary border border-white/5 group-hover:bg-brand-primary/10 transition-all">
                                    <FileText size={28} />
                                </div>
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">Neural Resume</h3>
                                <p className="text-dark-muted text-sm mb-10 leading-relaxed font-medium">Generate a precision-engineered resume optimized for high-frequency recruitment algorithms.</p>
                                <Button variant="ghost" className="w-full justify-between" onClick={() => setActiveTab('resume')} icon={ArrowRight}>LAUNCH BUILDER</Button>
                            </Card>

                            <Card glass padding="p-10" className="border-white/5 group hover:border-brand-primary/30 transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 text-brand-primary border border-white/5 group-hover:bg-brand-primary/10 transition-all">
                                    <Layout size={28} />
                                </div>
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">Manifest Portfolio</h3>
                                <p className="text-dark-muted text-sm mb-10 leading-relaxed font-medium">Showcase your architectural projects and validated credentials in a dynamic, high-visual manifest.</p>
                                <Button variant="ghost" className="w-full justify-between" onClick={() => setActiveTab('portfolio')} icon={ArrowRight}>ARCHITECT DEPLOY</Button>
                            </Card>

                            <Card glass padding="p-10" className="border-white/5 group hover:border-brand-primary/30 transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 text-brand-primary border border-white/5 group-hover:bg-brand-primary/10 transition-all">
                                    <Globe size={28} />
                                </div>
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">Global Signals</h3>
                                <p className="text-dark-muted text-sm mb-10 leading-relaxed font-medium">Scan for matching enterprise protocols and elite-tier opportunities aligned with your skill matrix.</p>
                                <Button variant="ghost" className="w-full justify-between" onClick={() => navigate('/browse')} icon={ArrowRight}>SCAN NETWORK</Button>
                            </Card>
                        </motion.div>
                    )}

                    {activeTab === 'resume' && (
                        <motion.div
                            key="resume"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-4xl mx-auto"
                        >
                            <Card glass padding="p-12" className="border-brand-primary/10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 blur-[80px] -mr-32 -mt-32" />

                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                                    <div className="space-y-2">
                                        <Badge variant="primary">Architect v1.0</Badge>
                                        <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">Resume <span className="text-brand-primary">Engine.</span></h2>
                                    </div>
                                    <button
                                        onClick={() => toast.success('Neural PDF Genesis Protocol Initiated')}
                                        className="flex items-center gap-3 px-8 py-4 bg-brand-primary text-dark-bg rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/20 hover:scale-[1.02] transition-all"
                                    >
                                        <Download size={18} /> Export Neural PDF
                                    </button>
                                </div>

                                <div className="space-y-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-6">
                                            <h4 className="text-[10px] font-black text-dark-muted uppercase tracking-[0.4em] mb-4">Identity Core</h4>
                                            <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 space-y-2">
                                                <p className="text-2xl font-black text-white italic tracking-tighter uppercase">{user.name}</p>
                                                <p className="text-xs font-black text-brand-primary uppercase tracking-widest">{user.email}</p>
                                                <p className="text-[10px] text-dark-muted font-black uppercase tracking-[0.2em] mt-4 opacity-50">Authorized Operator</p>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <h4 className="text-[10px] font-black text-dark-muted uppercase tracking-[0.4em] mb-4">Skill Matrix</h4>
                                            <div className="flex flex-wrap gap-3">
                                                {user.skills?.length > 0 ? user.skills.map((s, idx) => (
                                                    <span key={idx} className="px-5 py-2.5 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-xl text-[10px] font-black uppercase tracking-widest">{s}</span>
                                                )) : (
                                                    <div className="w-full p-8 border border-dashed border-white/10 rounded-[2rem] text-center text-[10px] font-black uppercase tracking-widest text-dark-muted opacity-40">
                                                        No skills indexed.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6 pt-10 border-t border-white/5">
                                        <h4 className="text-[10px] font-black text-dark-muted uppercase tracking-[0.4em] mb-4">Neural Profile Summary</h4>
                                        <textarea
                                            className="w-full bg-white/5 border border-white/5 rounded-[2rem] p-8 text-sm md:text-lg font-medium text-white/70 leading-relaxed focus:outline-none focus:border-brand-primary/30 transition-all min-h-[200px]"
                                            placeholder="Introduce your architectural capabilities to the network..."
                                            defaultValue={`Elite professional with a focus on ${user.skills?.slice(0, 2).join(' and ') || 'high-tier sectors'}. Demonstrated expertise in synchronizing complex protocols and building scalable infrastructure.`}
                                        />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {activeTab === 'portfolio' && (
                        <motion.div
                            key="portfolio"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-dark-layer1 border border-white/5 rounded-[3rem] p-16 text-center max-w-4xl mx-auto"
                        >
                            <div className="w-24 h-24 bg-brand-primary/10 text-brand-primary rounded-[2rem] flex items-center justify-center mx-auto mb-10 border border-brand-primary/20">
                                <Sparkles size={48} />
                            </div>
                            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-6">Manifest <span className="text-brand-primary">Builder.</span></h2>
                            <p className="text-dark-muted max-w-lg mx-auto mb-12 text-lg font-medium leading-relaxed">The Neural Portfolio interface is currently initializing. Soon you will be able to synchronize your project repository with global recruitment nodes.</p>
                            <Button variant="primary" size="lg" icon={Zap} onClick={() => toast.success('Portfolio Sync Protocol Initializing')}>INITIALIZE MODULE</Button>
                        </motion.div>
                    )}

                    {activeTab === 'jobs' && (
                        <motion.div
                            key="jobs"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                        >
                            {jobMatches.map((job) => (
                                <motion.div key={job._id || job.id} variants={itemVariants}>
                                    <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all group flex flex-col h-full relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                        <div className="flex justify-between items-start mb-8">
                                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                                                <Building2 size={24} className="text-brand-primary" />
                                            </div>
                                            <Badge variant="ghost" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[9px]">
                                                {job.matchScore}% NEURAL MATCH
                                            </Badge>
                                        </div>

                                        <div className="space-y-2 flex-grow">
                                            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none group-hover:text-brand-primary transition-colors">{job.title}</h3>
                                            <p className="text-brand-primary text-[11px] font-black uppercase tracking-[0.2em]">{job.company}</p>
                                            <div className="w-full h-px bg-white/5 my-6" />

                                            <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-dark-muted uppercase tracking-widest">
                                                <div className="flex items-center gap-2"><MapPin size={14} className="text-brand-primary" /> {job.location}</div>
                                                <div className="flex items-center gap-2 text-emerald-500"><DollarSign size={14} /> {job.salary}</div>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 mt-10">
                                            <Button
                                                variant="primary"
                                                className="flex-grow"
                                                icon={ArrowRight}
                                                onClick={() => handleApply(job._id)}
                                            >
                                                SYNOPSIS
                                            </Button>
                                            <button
                                                onClick={() => {
                                                    const isSaved = savedJobs.includes(job._id || job.id);
                                                    if (isSaved) {
                                                        setSavedJobs(savedJobs.filter(id => id !== (job._id || job.id)));
                                                        toast.success('Protocol removed from vault');
                                                    } else {
                                                        setSavedJobs([...savedJobs, (job._id || job.id)]);
                                                        toast.success('Protocol stored in vault');
                                                    }
                                                }}
                                                className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all ${savedJobs.includes(job._id || job.id)
                                                        ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                                                        : 'bg-white/5 border-white/5 text-dark-muted hover:text-white hover:bg-white/10'
                                                    }`}
                                            >
                                                <Bookmark size={20} fill={savedJobs.includes(job._id || job.id) ? "currentColor" : "none"} />
                                            </button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CareerCenter;
