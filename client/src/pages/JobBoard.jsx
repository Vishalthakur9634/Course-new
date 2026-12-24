import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase, Search, Filter, MapPin, DollarSign, Clock,
    Building2, TrendingUp, BookmarkPlus, ExternalLink, Plus, X, Loader2, Trash2, Send, Rocket, Sparkles, ChevronRight, Zap
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const JobBoard = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('all');
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [applyData, setApplyData] = useState({ resume: '', coverLetter: '' });
    const [isApplying, setIsApplying] = useState(false);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isManager = ['instructor', 'superadmin', 'admin'].includes(user.role);

    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        type: 'Full-time',
        description: '',
        skills: '',
        applicationUrl: ''
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/jobs');
            setJobs(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching jobs:', error);
            toast.error('Failed to load neural career paths');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const payload = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            };
            await api.post('/jobs', payload);
            toast.success('Opportunity deployed to the matrix');
            setShowCreateModal(false);
            setFormData({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '', skills: '', applicationUrl: '' });
            fetchJobs();
        } catch (error) {
            toast.error('Failed to manifest opportunity');
        } finally {
            setIsSaving(false);
        }
    };

    const handleApply = async (e) => {
        e.preventDefault();
        setIsApplying(true);
        try {
            await api.post(`/jobs/${selectedJob._id}/apply`, applyData);
            toast.success('Neural transmission successful');
            setShowApplyModal(false);
            setApplyData({ resume: '', coverLetter: '' });
            fetchJobs();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Transmission failed');
        } finally {
            setIsApplying(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/jobs/${id}`);
            toast.success('Protocol terminated');
            fetchJobs();
        } catch (error) {
            toast.error('Termination sequence failed');
        }
    };

    const stats = [
        { label: 'Active Protocols', value: jobs.length, icon: Briefcase },
        { label: 'Domains', value: [...new Set(jobs.map(j => j.company))].length, icon: Building2 },
        { label: 'Secure Saved', value: 0, icon: BookmarkPlus },
        { label: 'Signal Stream', value: 0, icon: TrendingUp }
    ];

    const filteredJobs = jobs.filter(job => {
        const matchesType = selectedType === 'all' || job.type.toLowerCase() === selectedType.toLowerCase();
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (job.company && job.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (job.skills && job.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())));
        return matchesType && matchesSearch;
    });

    if (loading && jobs.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white space-y-6">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Synchronizing Career Matrix...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-x-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-5%] left-[-5%] w-[600px] h-[600px] bg-brand-primary/5 blur-[120px] rounded-full" />
            </div>

            {/* LIVE DATA STREAM */}
            <div className="bg-black/40 backdrop-blur-xl border-b border-white/5 py-4 -mx-10 mb-12 overflow-hidden relative z-10 hidden md:block">
                <div className="flex whitespace-nowrap animate-marquee items-center gap-16">
                    {[1, 2, 3].map(i => (
                        <React.Fragment key={i}>
                            <span className="flex items-center gap-3 text-[9px] font-black text-brand-primary uppercase tracking-[0.3em]">
                                <Zap size={14} className="animate-pulse" /> NEW PROTOCOL: SENIOR NEURAL ARCHITECT @ CYBERCORE • $220K+
                            </span>
                            <span className="flex items-center gap-3 text-[9px] font-black text-white/40 uppercase tracking-[0.3em]">
                                <TrendingUp size={14} /> REMOTE OP: QUANTUM DESIGNER @ VOID • EQUITY
                            </span>
                            <span className="flex items-center gap-3 text-[9px] font-black text-emerald-500 uppercase tracking-[0.3em]">
                                <Rocket size={14} /> HIRING: FULL STACK GHOST @ PHANTOM • 0.8 BTC SIGNING
                            </span>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <div className="relative z-10">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20"
                >
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20 transform -rotate-6">
                                <Briefcase className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary" size="sm">Neural Career Engine v2.0</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Career <span className="text-brand-primary">Engine.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-sm md:text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Navigate the decentralized opportunity matrix. Match your neural profile with high-tier sector protocols.
                        </p>
                    </div>

                    {isManager && (
                        <Button
                            variant="primary"
                            size="lg"
                            icon={Plus}
                            onClick={() => setShowCreateModal(true)}
                            className="w-full lg:w-auto"
                        >
                            DEPLOY OPPORTUNITY
                        </Button>
                    )}
                </motion.div>

                {/* STATS */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-6" className="border-white/5 hover:border-brand-primary/20 transition-all group">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] opacity-50">{stat.label}</p>
                                    <h4 className="text-4xl font-black text-white italic tracking-tighter group-hover:text-brand-primary transition-colors">{stat.value}</h4>
                                </div>
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-dark-muted group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
                                    <stat.icon size={20} />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* FILTERS & SEARCH */}
                <div className="flex flex-col lg:flex-row items-center gap-6 mb-12">
                    <div className="relative w-full lg:w-[400px] group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="SCAN FOR FREQUENCIES..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#141414] border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 transition-all placeholder:text-white/10"
                        />
                    </div>

                    <div className="flex items-center gap-2 bg-[#141414] p-2 rounded-2xl border border-white/5 w-full lg:w-auto overflow-x-auto no-scrollbar">
                        {['all', 'remote', 'full-time', 'contract'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setSelectedType(type)}
                                className={`px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap ${selectedType === type
                                    ? 'bg-brand-primary text-dark-bg shadow-xl shadow-brand-primary/20'
                                    : 'text-dark-muted hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {type.replace('-', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* JOB GRID */}
                <div className="grid grid-cols-1 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredJobs.length > 0 ? filteredJobs.map((job, idx) => (
                            <motion.div
                                key={job._id}
                                layout
                                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.4, delay: idx * 0.05 }}
                            >
                                <Card glass padding="p-8" className="border-white/5 hover:border-brand-primary/30 transition-all group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-brand-primary/10 transition-all" />

                                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative z-10">
                                        <div className="flex-1 flex flex-col md:flex-row items-start gap-8">
                                            <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all transform group-hover:rotate-6">
                                                <Building2 size={32} className="text-dark-muted group-hover:text-brand-primary transition-colors" />
                                            </div>

                                            <div className="space-y-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-3">
                                                        <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-brand-primary transition-colors">
                                                            {job.title}
                                                        </h3>
                                                        <Badge variant="ghost" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[9px]">
                                                            <Sparkles size={10} className="mr-1" /> {Math.floor(Math.random() * (99 - 85 + 1) + 85)}% NEURAL MATCH
                                                        </Badge>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] font-black text-dark-muted uppercase tracking-widest">
                                                        <span className="flex items-center gap-2">
                                                            <Building2 size={14} className="text-brand-primary" /> {job.company}
                                                        </span>
                                                        <span className="flex items-center gap-2">
                                                            <MapPin size={14} className="text-brand-primary" /> {job.location}
                                                        </span>
                                                        <span className="flex items-center gap-2 text-emerald-500">
                                                            <DollarSign size={14} /> {job.salary}
                                                        </span>
                                                        <span className="flex items-center gap-2">
                                                            <Clock size={14} className="text-brand-primary" /> {new Date(job.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex gap-2 flex-wrap">
                                                    {job.skills?.slice(0, 5).map((skill, sIdx) => (
                                                        <span
                                                            key={sIdx}
                                                            className="px-4 py-2 bg-white/5 text-[9px] font-black text-white/60 rounded-full border border-white/5 group-hover:border-brand-primary/20 uppercase tracking-[0.2em] transition-all"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}
                                                    {job.skills?.length > 5 && (
                                                        <span className="text-[9px] font-black text-brand-primary/60 self-center">+{job.skills.length - 5} MORE</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-2">
                                                {(user.role === 'superadmin' || user.role === 'admin' || job.postedBy?._id === user._id) && (
                                                    <button
                                                        onClick={() => handleDelete(job._id)}
                                                        className="w-12 h-12 flex items-center justify-center bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl border border-red-500/10 transition-all"
                                                        title="Terminate Protocol"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>
                                                )}
                                                <button className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-brand-primary/20 text-dark-muted hover:text-brand-primary rounded-2xl border border-white/5 hover:border-brand-primary/20 transition-all">
                                                    <BookmarkPlus size={20} />
                                                </button>
                                            </div>

                                            <Button
                                                variant="primary"
                                                icon={job.applicationUrl ? ExternalLink : Rocket}
                                                onClick={() => {
                                                    if (job.applicationUrl) {
                                                        window.open(job.applicationUrl, '_blank');
                                                    } else {
                                                        setSelectedJob(job);
                                                        setShowApplyModal(true);
                                                    }
                                                }}
                                            >
                                                INITIALIZE OPS
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        )) : (
                            <div className="text-center py-40 bg-[#0a0a0a] rounded-[3rem] border border-dashed border-white/10">
                                <Search size={64} className="text-dark-muted mx-auto mb-8 opacity-20" />
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-2">Zero Signals Detected</h3>
                                <p className="text-dark-muted text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Adjust your neural scan parameters</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* CREATE MODAL */}
                <AnimatePresence>
                    {showCreateModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                                onClick={() => setShowCreateModal(false)}
                            />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                                className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl"
                            >
                                <div className="p-10 space-y-10 overflow-y-auto max-h-[85vh] no-scrollbar">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-8">
                                        <div className="space-y-1">
                                            <Badge variant="primary">SECURE DEPLOYMENT</Badge>
                                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Manifest <span className="text-brand-primary">Opportunity</span></h2>
                                        </div>
                                        <button onClick={() => setShowCreateModal(false)} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-dark-muted hover:text-white hover:bg-white/10 transition-all"><X size={24} /></button>
                                    </div>

                                    <form onSubmit={handleCreateJob} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <Input
                                                label="PROTOCOL TITLE"
                                                value={formData.title}
                                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                                placeholder="e.g. Lead Neural Architect"
                                                required
                                            />
                                            <Input
                                                label="TARGET DOMAIN"
                                                value={formData.company}
                                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                                                placeholder="e.g. CyberX Labs"
                                                required
                                            />
                                            <Input
                                                label="SYCTOR LOCATION"
                                                value={formData.location}
                                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                                placeholder="e.g. Neo-Tokyo / Remote"
                                                required
                                            />
                                            <Input
                                                label="RESOURCING BUFFER (SALARY)"
                                                value={formData.salary}
                                                onChange={e => setFormData({ ...formData, salary: e.target.value })}
                                                placeholder="e.g. $180k - $240k"
                                                required
                                            />
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-1">DEPLOYMENT TYPE</label>
                                                <select
                                                    className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                                                    value={formData.type}
                                                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                                                >
                                                    <option value="Full-time">Full-time</option>
                                                    <option value="Contract">Contract</option>
                                                    <option value="Internship">Internship</option>
                                                    <option value="Remote">Remote</option>
                                                </select>
                                            </div>
                                            <Input
                                                label="EXTERNAL SYNC URL (OPTIONAL)"
                                                type="url"
                                                value={formData.applicationUrl}
                                                onChange={e => setFormData({ ...formData, applicationUrl: e.target.value })}
                                                placeholder="https://..."
                                            />
                                        </div>

                                        <Input
                                            label="SKILL FREQUENCIES (COMMA SEPARATED)"
                                            value={formData.skills}
                                            onChange={e => setFormData({ ...formData, skills: e.target.value })}
                                            placeholder="React, Rust, Neural-Loom..."
                                            required
                                        />

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-1">MISSION BRIEFING</label>
                                            <textarea
                                                className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all h-40 resize-none no-scrollbar"
                                                value={formData.description}
                                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                                placeholder="DESCRIBE THE CORE OBJECTIVES..."
                                                required
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="lg"
                                            className="w-full"
                                            loading={isSaving}
                                            icon={Rocket}
                                        >
                                            INITIALIZE DEPLOYMENT
                                        </Button>
                                    </form>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* APPLY MODAL */}
                <AnimatePresence>
                    {showApplyModal && (
                        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                                onClick={() => setShowApplyModal(false)}
                            />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                                className="relative w-full max-w-xl bg-[#0a0a0a] border border-brand-primary/30 rounded-[3rem] shadow-[0_0_80px_rgba(var(--brand-primary-rgb),0.15)] overflow-hidden"
                            >
                                <div className="p-10 space-y-10">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2">
                                            <Badge variant="primary">TRANSMISSION CHANNEL OPEN</Badge>
                                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Initialize <span className="text-brand-primary">Submission</span></h2>
                                            <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em]">TARGET: {selectedJob?.title} @ {selectedJob?.company}</p>
                                        </div>
                                        <button onClick={() => setShowApplyModal(false)} className="text-dark-muted hover:text-white transition-colors"><X size={24} /></button>
                                    </div>

                                    <form onSubmit={handleApply} className="space-y-8">
                                        <Input
                                            label="NEURAL RESUME ARCHIVE (URL)"
                                            type="url"
                                            required
                                            placeholder="https://your-portfolio.com/archive.pdf"
                                            value={applyData.resume}
                                            onChange={e => setApplyData({ ...applyData, resume: e.target.value })}
                                        />

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-1">MISSION MEMO</label>
                                            <textarea
                                                className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all h-40 resize-none no-scrollbar"
                                                placeholder="BRIEFLY QUANTIFY YOUR VALUE PROPOSITION..."
                                                value={applyData.coverLetter}
                                                onChange={e => setApplyData({ ...applyData, coverLetter: e.target.value })}
                                                required
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="lg"
                                            className="w-full"
                                            loading={isApplying}
                                            icon={Send}
                                        >
                                            TRANSMIT SIGNAL
                                        </Button>
                                    </form>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default JobBoard;
