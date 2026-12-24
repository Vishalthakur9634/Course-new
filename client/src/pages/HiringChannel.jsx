import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase, Building, MapPin, DollarSign, Clock, CheckCircle,
    XCircle, Users, Plus, ChevronRight, Search, FileText, Globe, Rocket, Sparkles, Zap, Trash2, Edit3, Eye, Send, ArrowLeft, Filter
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const HiringChannel = () => {
    const [user, setUser] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [myPosts, setMyPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('browse'); // 'browse', 'recruiter', 'create'
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        title: '', company: '', description: '', location: '',
        type: 'Full-time', minSalary: '', maxSalary: '', skills: ''
    });

    const [applicationData, setApplicationData] = useState({
        portfolioLink: '', resumeLink: '', coverNote: ''
    });

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const userData = JSON.parse(userStr);
            setUser(userData);
            fetchInitialData(userData);
        }
    }, []);

    const fetchInitialData = async (userData) => {
        setLoading(true);
        try {
            if (userData.role === 'instructor' || userData.role === 'superadmin' || userData.role === 'admin') {
                const { data } = await api.get('/hiring/my-posts');
                setMyPosts(data);
                setViewMode('recruiter');
            }
            const { data: publicJobs } = await api.get('/hiring');
            setJobs(publicJobs);
        } catch (error) {
            console.error('Error fetching jobs:', error);
            toast.error('Failed to synchronize recruitment feed');
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const payload = {
                ...formData,
                salaryRange: { min: formData.minSalary, max: formData.maxSalary },
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            };

            if (editId) {
                await api.put(`/hiring/${editId}`, payload);
                toast.success('Protocol manifest updated');
            } else {
                await api.post('/hiring', payload);
                toast.success('Opportunity live on the network');
            }

            setViewMode('recruiter');
            setEditId(null);
            fetchInitialData(user);
            setFormData({ title: '', company: '', description: '', location: '', type: 'Full-time', minSalary: '', maxSalary: '', skills: '' });
        } catch (error) {
            toast.error(editId ? 'Update failed' : 'Deployment failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleApply = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await api.post(`/hiring/${selectedJob._id}/apply`, applicationData);
            toast.success('Neural profile transmitted');
            setShowApplyModal(false);
            setApplicationData({ portfolioLink: '', resumeLink: '', coverNote: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Transmission error');
        } finally {
            setIsSubmitting(false);
        }
    };
    const handleDeletePost = async (id) => {
        if (!window.confirm('Terminate this recruitment protocol?')) return;
        try {
            await api.delete(`/hiring/${id}`);
            toast.success('Opportunity decommissioned');
            fetchInitialData(user);
        } catch (error) {
            toast.error('Decommissioning failed');
        }
    };

    const handleEditPost = (post) => {
        setEditId(post._id);
        setFormData({
            title: post.title,
            company: post.company,
            description: post.description,
            location: post.location,
            type: post.type || 'Full-time',
            minSalary: post.salaryRange?.min || '',
            maxSalary: post.salaryRange?.max || '',
            skills: post.skills ? post.skills.join(', ') : ''
        });
        setViewMode('create');
        toast.info('Protocol manifest loaded for editing');
    };

    const stats = [
        { label: 'Network Reach', value: '1.2M', icon: Globe },
        { label: 'Active Signals', value: jobs.length, icon: Zap },
        { label: 'Vetted Talent', value: '14k+', icon: Users },
        { label: 'Deployments', value: myPosts.length, icon: Briefcase }
    ];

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
            <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white space-y-6">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Initializing Recruitment Protocols...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-5%] left-[-5%] w-[700px] h-[700px] bg-brand-primary/5 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-primary/5 blur-[100px] rounded-full" />
            </div>

            <div className="relative z-10">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Briefcase className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Ecosystem Hub v3.4</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Hiring <span className="text-brand-primary">Channel.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-sm md:text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            {user?.role === 'student'
                                ? 'Access high-vulnerability sectors and elite enterprise protocols.'
                                : 'Command your recruitment stack with real-time talent analytics.'}
                        </p>
                    </div>

                    {(user?.role === 'instructor' || user?.role === 'superadmin' || user?.role === 'admin') && (
                        <div className="flex items-center gap-2 bg-[#141414] p-2 rounded-2xl border border-white/5 w-full lg:w-auto">
                            <button
                                onClick={() => setViewMode('recruiter')}
                                className={`flex-1 lg:flex-none px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'recruiter' ? 'bg-brand-primary text-dark-bg' : 'text-dark-muted hover:text-white'}`}
                            >
                                <Eye size={14} className="inline mr-2" /> Manage
                            </button>
                            <button
                                onClick={() => setViewMode('create')}
                                className={`flex-1 lg:flex-none px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'create' ? 'bg-brand-primary text-dark-bg' : 'text-dark-muted hover:text-white'}`}
                            >
                                <Plus size={14} className="inline mr-2" /> Deploy
                            </button>
                            {(user?.role === 'student' || true) && (
                                <button
                                    onClick={() => setViewMode('browse')}
                                    className={`flex-1 lg:flex-none px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'browse' ? 'bg-brand-primary text-dark-bg' : 'text-dark-muted hover:text-white'}`}
                                >
                                    <Search size={14} className="inline mr-2" /> Explore
                                </button>
                            )}
                        </div>
                    )}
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

                {/* CONTENT AREA */}
                <main className="relative">
                    <AnimatePresence mode="wait">
                        {/* RECRUITER: CREATE VIEW */}
                        {viewMode === 'create' && (
                            <motion.div
                                key="create"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                className="max-w-4xl mx-auto"
                            >
                                <Card glass padding="p-10" className="border-brand-primary/10">
                                    <div className="flex items-center justify-between mb-12">
                                        <div className="space-y-2">
                                            <Badge variant="primary">New Deployment</Badge>
                                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Manifest <span className="text-brand-primary">Opportunity.</span></h2>
                                        </div>
                                        <button onClick={() => setViewMode('recruiter')} className="text-dark-muted hover:text-white transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                            <ArrowLeft size={16} /> Back to fleet
                                        </button>
                                    </div>

                                    <form onSubmit={handleCreatePost} className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <Input label="ROLE DESIGNATION" required placeholder="e.g. Senior Neural Engineer" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                                            <Input label="TARGET DOMAIN (COMPANY)" required placeholder="e.g. CyberX Labs" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-1">MISSION PARAMETERS (DESCRIPTION)</label>
                                            <textarea required rows="5" className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all no-scrollbar" placeholder="Quantify the objectives..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            <Input label="SECTOR LOCATION" required placeholder="Neo-Tokyo / Remote" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                                            <Input label="MIN YIELD" type="number" placeholder="90000" value={formData.minSalary} onChange={e => setFormData({ ...formData, minSalary: e.target.value })} />
                                            <Input label="MAX YIELD" type="number" placeholder="150000" value={formData.maxSalary} onChange={e => setFormData({ ...formData, maxSalary: e.target.value })} />
                                        </div>

                                        <Input label="SKILL FREQUENCIES (COMMA SEPARATED)" placeholder="React, Rust, DeepLearning" value={formData.skills} onChange={e => setFormData({ ...formData, skills: e.target.value })} />

                                        <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting} icon={Rocket}>PUBLISH PROTOCOL</Button>
                                    </form>
                                </Card>
                            </motion.div>
                        )}

                        {/* RECRUITER: MANAGE VIEW */}
                        {viewMode === 'recruiter' && (
                            <motion.div
                                key="recruiter"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="space-y-6"
                            >
                                <div className="flex items-center justify-between mb-8 px-2">
                                    <h3 className="text-xl font-black text-white italic tracking-tighter uppercase">Deployed <span className="text-brand-primary">Fleet</span></h3>
                                    <Badge variant="ghost" className="bg-white/5 text-[9px]">{myPosts.length} ACTIVE</Badge>
                                </div>

                                {myPosts.map((post) => (
                                    <motion.div key={post._id} variants={itemVariants}>
                                        <Card glass padding="p-8" className="border-white/5 group hover:border-brand-primary/30 transition-all flex flex-col md:flex-row justify-between items-center gap-8">
                                            <div className="flex items-center gap-6">
                                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-dark-muted group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
                                                    <Building size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-black text-white italic tracking-tighter uppercase group-hover:text-brand-primary transition-colors">{post.title}</h3>
                                                    <div className="flex items-center gap-4 mt-1 text-[10px] font-black text-dark-muted uppercase tracking-widest opacity-60">
                                                        <span>{post.company}</span>
                                                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                                                        <span>{post.location}</span>
                                                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                                                        <span className="text-brand-primary">{post.applicationCount || 0} APPLICANTS</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => handleEditPost(post)}
                                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/5 rounded-2xl text-dark-muted hover:text-white hover:bg-white/10 transition-all font-black uppercase text-[10px]"
                                                    title="Edit Post"
                                                >
                                                    <Edit3 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => toast.success('Neural talent filtering active')}
                                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/5 rounded-2xl text-dark-muted hover:text-white hover:bg-white/10 transition-all"
                                                    title="Applicant Insights"
                                                >
                                                    <Users size={18} />
                                                </button>
                                                <button
                                                    onClick={() => toast.success(`Viewing ${post.applicationCount || 0} candidate profiles`)}
                                                    className="px-6 py-3 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-primary hover:text-dark-bg transition-all"
                                                >
                                                    View Applications
                                                </button>
                                                <button
                                                    onClick={() => handleDeletePost(post._id)}
                                                    className="w-12 h-12 flex items-center justify-center bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                                    title="Decommission Post"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}

                                {myPosts.length === 0 && (
                                    <div className="text-center py-40 border border-dashed border-white/10 rounded-[3rem]">
                                        <Briefcase size={48} className="mx-auto mb-6 text-dark-muted opacity-20" />
                                        <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.4em] opacity-40">No active assets in the field.</p>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* STUDENT/BROWSE VIEW */}
                        {(viewMode === 'browse' || (!user || user.role === 'student')) && (
                            <motion.div
                                key="browse"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                            >
                                {jobs.map((job) => (
                                    <motion.div key={job._id} variants={itemVariants}>
                                        <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all group flex flex-col h-full relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                            <div className="flex justify-between items-start mb-8">
                                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                                                    <Building size={24} className="text-brand-primary" />
                                                </div>
                                                <Badge variant="ghost" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[9px]">
                                                    <Sparkles size={10} className="mr-1" /> TOP TIER MATCH
                                                </Badge>
                                            </div>

                                            <div className="space-y-2 flex-grow">
                                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none group-hover:text-brand-primary transition-colors">{job.title}</h3>
                                                <p className="text-brand-primary text-[11px] font-black uppercase tracking-[0.2em]">{job.company}</p>
                                                <div className="w-full h-px bg-white/5 my-6" />

                                                <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-dark-muted uppercase tracking-widest">
                                                    <div className="flex items-center gap-2"><MapPin size={14} className="text-brand-primary" /> {job.location}</div>
                                                    <div className="flex items-center gap-2"><Clock size={14} className="text-brand-primary" /> {job.type}</div>
                                                    {job.salaryRange && (
                                                        <div className="flex items-center gap-2 text-emerald-500 col-span-2">
                                                            <DollarSign size={14} /> ${job.salaryRange.min.toLocaleString()} - ${job.salaryRange.max.toLocaleString()}
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex flex-wrap gap-2 mt-8">
                                                    {job.skills?.slice(0, 4).map((skill, i) => (
                                                        <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-[9px] font-black uppercase text-white/50 border border-white/5 group-hover:border-brand-primary/20 transition-all">{skill}</span>
                                                    ))}
                                                </div>
                                            </div>

                                            <Button
                                                variant="primary"
                                                className="w-full mt-10"
                                                icon={Send}
                                                onClick={() => { setSelectedJob(job); setShowApplyModal(true); }}
                                            >
                                                INITIALIZE OPS
                                            </Button>
                                        </Card>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>

            {/* APPLY MODAL */}
            <AnimatePresence>
                {showApplyModal && selectedJob && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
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
                            className="relative w-full max-w-xl bg-[#0a0a0a] border border-brand-primary/30 rounded-[3rem] shadow-[0_0_80px_rgba(var(--brand-primary-rgb),0.2)] overflow-hidden"
                        >
                            <div className="p-10 space-y-10">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <Badge variant="primary">Transmission Sequence</Badge>
                                        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Apply for <span className="text-brand-primary">Protocol.</span></h2>
                                        <div className="flex items-center gap-2 text-[10px] font-black text-dark-muted uppercase tracking-[0.2em] opacity-60">
                                            <span>{selectedJob.title}</span>
                                            <span className="w-1 h-1 bg-white/20 rounded-full" />
                                            <span>{selectedJob.company}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setShowApplyModal(false)} className="text-dark-muted hover:text-white transition-colors"><XCircle size={28} /></button>
                                </div>

                                <form onSubmit={handleApply} className="space-y-8">
                                    <Input label="PORTFOLIO ARCHIVE (URL)" placeholder="https://carbon.id/yourname" value={applicationData.portfolioLink} onChange={e => setApplicationData({ ...applicationData, portfolioLink: e.target.value })} />
                                    <Input label="NEURAL RESUME (URL)" required placeholder="https://drive.link/resume.pdf" value={applicationData.resumeLink} onChange={e => setApplicationData({ ...applicationData, resumeLink: e.target.value })} />

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-1">MISSION MEMO</label>
                                        <textarea rows="4" className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all no-scrollbar" placeholder="Briefly justify your fit..." value={applicationData.coverNote} onChange={e => setApplicationData({ ...applicationData, coverNote: e.target.value })} />
                                    </div>
                                    <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting} icon={Send}>TRANSMIT SIGNAL</Button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HiringChannel;
