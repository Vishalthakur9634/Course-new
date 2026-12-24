import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FolderKanban, Search, Filter, Clock, DollarSign, Users,
    Star, Send, BookmarkPlus, Award, TrendingUp, Plus, X, Loader2, Trash2,
    Rocket, Briefcase, Zap, CheckCircle, ShieldCheck, Target, Layers, ArrowRight
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const ProjectMarketplace = () => {
    const [activeTab, setActiveTab] = useState('browse');
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [proposalData, setProposalData] = useState({ proposal: '' });
    const [myApplications, setMyApplications] = useState([]);
    const [isApplying, setIsApplying] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [savedProjects, setSavedProjects] = useState([]);

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const canManageProjects = ['superadmin', 'admin', 'instructor'].includes(user.role);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        budget: '',
        duration: '',
        difficulty: 'Intermediate',
        skills: ''
    });

    useEffect(() => {
        fetchProjects();
        const saved = JSON.parse(localStorage.getItem('savedProjects') || '[]');
        setSavedProjects(saved);
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const [projRes, appRes] = await Promise.all([
                api.get('/projects'),
                api.get('/projects/my/applications')
            ]);
            setProjects(Array.isArray(projRes.data) ? projRes.data : []);
            setMyApplications(Array.isArray(appRes.data) ? appRes.data : []);
        } catch (error) {
            console.error('Error fetching project data:', error);
            toast.error('Project synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await api.post('/projects', formData);
            toast.success('Project deployed to marketplace');
            setShowCreateModal(false);
            setFormData({ title: '', description: '', budget: '', duration: '', difficulty: 'Intermediate', skills: '' });
            fetchProjects();
        } catch (error) {
            toast.error('Deployment sequence failed');
        } finally {
            setIsSaving(false);
        }
    };

    const handleApply = async (e) => {
        e.preventDefault();
        setIsApplying(true);
        try {
            await api.post(`/projects/${selectedProject._id}/apply`, proposalData);
            toast.success('Proposal transmitted successfully');
            setShowApplyModal(false);
            setProposalData({ proposal: '' });
            fetchProjects();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Transmission interrupted');
        } finally {
            setIsApplying(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/projects/${id}`);
            toast.success('Project decommissioned');
            fetchProjects();
        } catch (error) {
            toast.error('Decommissioning failed');
        }
    };

    const toggleSaveProject = (e, project) => {
        e.preventDefault();
        e.stopPropagation();
        const isSaved = savedProjects.some(p => p._id === project._id);
        let newSaved;
        if (isSaved) {
            newSaved = savedProjects.filter(p => p._id !== project._id);
            toast.success('Project removed from vault');
        } else {
            newSaved = [...savedProjects, project];
            toast.success('Project archived in vault');
        }
        setSavedProjects(newSaved);
        localStorage.setItem('savedProjects', JSON.stringify(newSaved));
    };

    const stats = [
        { label: 'Active Projects', value: projects.length, icon: FolderKanban },
        { label: 'My Submissions', value: myApplications.length, icon: Rocket },
        { label: 'Global Contracts', value: '482+', icon: Briefcase },
        { label: 'Network Velocity', value: '98%', icon: Zap }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    if (loading && projects.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Syncing Marketplace Signals...</p>
            </div>
        );
    }

    const filteredProjects = projects.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-primary/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 space-y-16">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Rocket className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Collaboration Terminal v2.1</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Project <span className="text-brand-primary">Market.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Deploy your skills to high-impact sectors and collaborative protocols.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                        <div className="relative group flex-1 sm:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="SEARCH PROJECT SIGNALS..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                            />
                        </div>
                        {canManageProjects && (
                            <Button variant="primary" size="lg" icon={Plus} onClick={() => setShowCreateModal(true)}>
                                LIST PROJECT
                            </Button>
                        )}
                    </div>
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
                                <stat.icon size={16} className="text-brand-primary" />
                            </div>
                            <p className="text-4xl font-black text-white tracking-tighter mt-auto">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                {/* TABS */}
                <div className="flex items-center gap-8 border-b border-white/5 pb-4 overflow-x-auto no-scrollbar">
                    {['browse', 'my-applications', 'saved'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative py-2 whitespace-nowrap ${activeTab === tab ? 'text-brand-primary' : 'text-dark-muted hover:text-white'
                                }`}
                        >
                            {tab.replace('-', ' ')}
                            {activeTab === tab && (
                                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                            )}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <AnimatePresence mode="wait">
                    {activeTab === 'browse' && (
                        <motion.div
                            key="browse"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredProjects.map((project) => (
                                <motion.div key={project._id} variants={itemVariants}>
                                    <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all group flex flex-col h-full relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                        <div className="flex justify-between items-start mb-8">
                                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                                                <FolderKanban size={24} className="text-brand-primary" />
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={(e) => toggleSaveProject(e, project)}
                                                    className={`p-3 rounded-xl backdrop-blur-md transition-all border ${savedProjects.some(p => p._id === project._id) ? 'bg-brand-primary border-brand-primary text-black' : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/30'}`}
                                                >
                                                    <BookmarkPlus size={18} />
                                                </button>
                                                <Badge variant={project.difficulty === 'Advanced' ? 'primary' : 'ghost'} className="text-[9px]">
                                                    {project.difficulty}
                                                </Badge>
                                            </div>
                                        </div>

                                        <div className="space-y-3 flex-grow">
                                            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none group-hover:text-brand-primary transition-colors">{project.title}</h3>
                                            <p className="text-dark-muted text-[11px] line-clamp-3 leading-relaxed font-medium opacity-80">{project.description}</p>

                                            <div className="w-full h-px bg-white/5 my-6" />

                                            <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-dark-muted uppercase tracking-widest">
                                                <div className="flex items-center gap-2"><DollarSign size={14} className="text-brand-primary" /> {project.budget}</div>
                                                <div className="flex items-center gap-2"><Clock size={14} className="text-brand-primary" /> {project.duration}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 mt-10">
                                            <Button
                                                variant="primary"
                                                className="flex-1"
                                                icon={Send}
                                                onClick={() => { setSelectedProject(project); setShowApplyModal(true); }}
                                            >
                                                INITIALIZE
                                            </Button>
                                            {canManageProjects && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="w-12 h-12 p-0 text-red-500 hover:bg-red-500/10"
                                                    icon={Trash2}
                                                    onClick={() => handleDelete(project._id)}
                                                />
                                            )}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'saved' && (
                        <motion.div
                            key="saved"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {savedProjects.length > 0 ? (
                                savedProjects.map((project) => (
                                    <motion.div key={project._id} variants={itemVariants}>
                                        <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all group flex flex-col h-full relative overflow-hidden">
                                            <div className="flex justify-between items-start mb-8">
                                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all">
                                                    <FolderKanban size={24} className="text-brand-primary" />
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={(e) => toggleSaveProject(e, project)}
                                                        className="p-3 rounded-xl backdrop-blur-md bg-brand-primary border-brand-primary text-black transition-all"
                                                    >
                                                        <BookmarkPlus size={18} />
                                                    </button>
                                                    <Badge variant={project.difficulty === 'Advanced' ? 'primary' : 'ghost'} className="text-[9px]">
                                                        {project.difficulty}
                                                    </Badge>
                                                </div>
                                            </div>

                                            <div className="space-y-3 flex-grow">
                                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none group-hover:text-brand-primary transition-colors">{project.title}</h3>
                                                <p className="text-dark-muted text-[11px] line-clamp-3 leading-relaxed font-medium opacity-80">{project.description}</p>

                                                <div className="w-full h-px bg-white/5 my-6" />

                                                <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-dark-muted uppercase tracking-widest">
                                                    <div className="flex items-center gap-2"><DollarSign size={14} className="text-brand-primary" /> {project.budget}</div>
                                                    <div className="flex items-center gap-2"><Clock size={14} className="text-brand-primary" /> {project.duration}</div>
                                                </div>
                                            </div>

                                            <div className="mt-10">
                                                <Button
                                                    variant="primary"
                                                    className="w-full"
                                                    icon={Send}
                                                    onClick={() => { setSelectedProject(project); setShowApplyModal(true); }}
                                                >
                                                    INITIALIZE
                                                </Button>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 flex flex-col items-center justify-center border border-white/5 rounded-[3rem] bg-white/[0.01]">
                                    <BookmarkPlus size={48} className="text-white/10 mb-4" />
                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">No projects in vault</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* MODALS */}
            {/* Create Project Modal and Proposal Modal would go here, optimized with UI components */}
            <AnimatePresence>
                {(showCreateModal || showApplyModal) && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                            onClick={() => { setShowCreateModal(false); setShowApplyModal(false); }}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-xl bg-[#0a0a0a] border border-brand-primary/30 rounded-[3rem] shadow-[0_0_80px_rgba(var(--brand-primary-rgb),0.2)] overflow-hidden"
                        >
                            <div className="p-10 space-y-10">
                                {showCreateModal ? (
                                    <>
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-2">
                                                <Badge variant="primary">New Deployment</Badge>
                                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">List <span className="text-brand-primary">Project.</span></h2>
                                            </div>
                                            <button onClick={() => setShowCreateModal(false)} className="text-dark-muted hover:text-white"><X size={28} /></button>
                                        </div>
                                        <form onSubmit={handleCreateProject} className="grid grid-cols-2 gap-6">
                                            <div className="col-span-2"><Input label="PROJECT CODE/TITLE" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} /></div>
                                            <Input label="BUDGET" placeholder="$1,500" value={formData.budget} onChange={e => setFormData({ ...formData, budget: e.target.value })} />
                                            <Input label="TIMELINE" placeholder="4 Weeks" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
                                            <div className="col-span-2">
                                                <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-2">SPECIFICATIONS</label>
                                                <textarea
                                                    rows="4" required
                                                    className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white mt-2 focus:outline-none focus:border-brand-primary/40"
                                                    value={formData.description}
                                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                                />
                                            </div>
                                            <div className="col-span-2">
                                                <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSaving} icon={Rocket}>LAUNCH LISTING</Button>
                                            </div>
                                        </form>
                                    </>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-2">
                                                <Badge variant="primary">Access Request</Badge>
                                                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">Initialize <span className="text-brand-primary">Proposal.</span></h2>
                                                <p className="text-[10px] text-dark-muted font-black uppercase tracking-widest">{selectedProject?.title}</p>
                                            </div>
                                            <button onClick={() => setShowApplyModal(false)} className="text-dark-muted hover:text-white"><X size={28} /></button>
                                        </div>
                                        <form onSubmit={handleApply} className="space-y-8">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] ml-2">MISSION STRATEGY</label>
                                                <textarea
                                                    rows="6" required placeholder="Outline your technical approach..."
                                                    className="w-full bg-[#141414] border border-white/5 rounded-2xl p-5 text-[11px] font-black uppercase tracking-widest text-white mt-2 focus:outline-none focus:border-brand-primary/40 transition-all"
                                                    value={proposalData.proposal}
                                                    onChange={e => setProposalData({ proposal: e.target.value })}
                                                />
                                            </div>
                                            <Button type="submit" variant="primary" size="lg" className="w-full" loading={isApplying} icon={Send}>TRANSMIT SIGNAL</Button>
                                        </form>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectMarketplace;
