import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, GraduationCap, Search, Filter, MapPin,
    Briefcase, MessageCircle, Share2, Award, Star,
    CheckCircle, Globe, ChevronRight, Bookmark, Sparkles,
    Zap, Link as LinkIcon, ExternalLink, Send, ArrowRight
} from 'lucide-react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

const AlumniNetwork = () => {
    const [selectedRole, setSelectedRole] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [connectingId, setConnectingId] = useState(null);
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchAlumni();
    }, [selectedRole, searchQuery]);

    const fetchAlumni = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/users/directory?role=${selectedRole}&search=${searchQuery}`);
            setAlumni(data);
        } catch (error) {
            console.error('Error fetching alumni:', error);
            toast.error('Failed to synchronize network signals');
        } finally {
            setLoading(false);
        }
    };

    const handleConnect = async (userId) => {
        setConnectingId(userId);
        try {
            await api.post(`/users/follow/${userId}`);
            toast.success('Connection protocol established');
            fetchAlumni();
        } catch (error) {
            toast.error('Synchronization interrupted');
        } finally {
            setConnectingId(null);
        }
    };

    const stats = [
        { label: 'Network Node Count', value: '4.5k+', icon: Users },
        { label: 'Global Placement', value: '3.8k+', icon: Globe },
        { label: 'Active Mentors', value: '340', icon: GraduationCap },
        { label: 'Average Yield Lift', value: '45%', icon: Zap }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-5%] left-[-5%] w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-primary/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-20">
                    <div className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Users className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Ecosystem Directory v4.1</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Alumni <span className="text-brand-primary">Network.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Synchronize with elite graduates and leverage the collective intelligence of our global fleet.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row bg-[#141414] p-2 rounded-2xl border border-white/5 w-full lg:w-auto gap-2">
                        <div className="relative group flex-1 lg:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Filter by Name, Role, or Skill..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent border-none pl-12 pr-6 py-3 text-[10px] uppercase font-black tracking-widest text-white focus:outline-none placeholder:text-dark-muted/40"
                            />
                        </div>
                        <div className="flex bg-white/5 p-1 rounded-xl">
                            {['all', 'student', 'instructor'].map((role) => (
                                <button
                                    key={role}
                                    onClick={() => setSelectedRole(role)}
                                    className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${selectedRole === role ? 'bg-brand-primary text-dark-bg' : 'text-dark-muted hover:text-white'}`}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>
                </header>

                {/* STATS */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
                >
                    {stats.map((stat, idx) => (
                        <motion.div key={idx} variants={itemVariants}>
                            <Card glass padding="p-8" className="border-white/5 group hover:border-brand-primary/20 transition-all">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-dark-muted uppercase tracking-[0.3em] opacity-40">{stat.label}</p>
                                        <h4 className="text-3xl font-black text-white italic tracking-tighter group-hover:text-brand-primary transition-colors">{stat.value}</h4>
                                    </div>
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-dark-muted group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
                                        <stat.icon size={20} />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* ALUMNI DIRECTORY */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-40 space-y-6">
                                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Scanning Directory Nodes...</p>
                                </div>
                            ) : (
                                <motion.div
                                    key="directory"
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                                >
                                    {alumni.map((member) => (
                                        <motion.div key={member._id} variants={itemVariants}>
                                            <Card glass padding="p-8" className="border-white/5 group hover:border-brand-primary/30 transition-all flex flex-col h-full relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[60px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                                <div className="flex items-start justify-between mb-8">
                                                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20 transition-all text-2xl font-black italic text-brand-primary">
                                                        {member.name[0]}
                                                    </div>
                                                    <button
                                                        onClick={() => handleConnect(member._id)}
                                                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${member.followers?.includes(currentUser._id) ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-white/5 text-dark-muted hover:text-brand-primary hover:bg-brand-primary/10 border border-white/5 hover:border-brand-primary/20'}`}
                                                    >
                                                        {member.followers?.includes(currentUser._id) ? <CheckCircle size={20} /> : (connectingId === member._id ? <div className="w-4 h-4 border-2 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" /> : <MessageCircle size={20} />)}
                                                    </button>
                                                </div>

                                                <div className="space-y-2 flex-grow">
                                                    <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase group-hover:text-brand-primary transition-colors">{member.name}</h3>
                                                    <p className="text-brand-primary text-[10px] font-black uppercase tracking-[0.2em]">{member.role || 'Elite Alumnus'}</p>
                                                    <div className="w-full h-px bg-white/5 my-6" />

                                                    <div className="space-y-3">
                                                        <div className="flex items-center gap-3 text-[10px] font-black text-dark-muted uppercase tracking-widest opacity-60">
                                                            <GraduationCap size={14} className="text-brand-primary" />
                                                            COHORT {new Date(member.createdAt).getFullYear()}
                                                        </div>
                                                        <div className="flex items-center gap-3 text-[10px] font-black text-dark-muted uppercase tracking-widest opacity-60">
                                                            <Users size={14} className="text-brand-primary" />
                                                            {member.followers?.length || 0} NETWORK LINKS
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-wrap gap-2 mt-8">
                                                        {(member.skills || []).slice(0, 4).map((skill, idx) => (
                                                            <span key={idx} className="px-3 py-1.5 bg-white/5 rounded-lg text-[8px] font-black uppercase text-white/50 border border-white/5 group-hover:border-brand-primary/20 transition-all">{skill}</span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <Button
                                                    variant="ghost"
                                                    className="w-full mt-10 justify-between group/btn"
                                                    onClick={() => navigate(`/profile/${member._id}`)}
                                                    icon={ArrowRight}
                                                >
                                                    ACCESS MANIFEST
                                                </Button>
                                            </Card>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* SIDE PANEL */}
                    <aside className="space-y-8">
                        {/* SUCCESS STORIES */}
                        <Card glass padding="p-8" className="border-brand-primary/10">
                            <div className="flex items-center gap-3 mb-8">
                                <Star className="text-brand-primary" size={20} />
                                <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] italic">Legacy Modules</h3>
                            </div>
                            <div className="space-y-8">
                                {[
                                    { title: 'Scaling Enterprise Logic at Microsoft', name: 'Liam Johnson', cohort: 2023, id: 'story-1' },
                                    { title: 'Orchestrating AI at DeepMind', name: 'Sarah Chen', cohort: 2022, id: 'story-2' }
                                ].map((story, i) => (
                                    <div
                                        key={i}
                                        onClick={() => toast.success(`Accessing ${story.title} Manifest...`)}
                                        className="group cursor-pointer space-y-2 border-b border-white/5 pb-6 last:border-0"
                                    >
                                        <h4 className="text-xs font-black text-white/80 group-hover:text-brand-primary transition-colors leading-relaxed uppercase italic tracking-tight">{story.title}</h4>
                                        <div className="flex items-center gap-2 text-[9px] text-dark-muted font-black uppercase tracking-widest opacity-60">
                                            <GraduationCap size={12} className="text-brand-primary" />
                                            {story.name} • {story.cohort}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => toast.success('Synchronizing with Global Success Database...')}
                                className="mt-10 text-brand-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all group"
                            >
                                ALL STORIES <ChevronRight size={14} />
                            </button>
                        </Card>

                        {/* EXCLUSIVE PERKS */}
                        <Card glass padding="p-8" className="border-white/5">
                            <div className="flex items-center gap-3 mb-8">
                                <Zap className="text-brand-primary" size={20} />
                                <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] italic">Protocol Perks</h3>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { title: 'Life-time Content Access', icon: CheckCircle },
                                    { title: 'Mentorship Discounts', icon: CheckCircle },
                                    { title: 'Job Referral Priority', icon: CheckCircle }
                                ].map((perk, i) => (
                                    <div key={i} className="flex items-center gap-4 text-[10px] text-dark-muted font-black uppercase tracking-widest opacity-70">
                                        <perk.icon size={16} className="text-brand-primary" />
                                        {perk.title}
                                    </div>
                                ))}
                            </div>
                            <div className="mt-10 p-5 bg-brand-primary/5 rounded-2xl border border-brand-primary/10 text-center">
                                <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-4">Network Growth</p>
                                <div className="flex justify-center -space-x-2">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-dark-bg bg-dark-layer2 flex items-center justify-center text-[10px] font-black italic text-brand-primary">
                                            A{i}
                                        </div>
                                    ))}
                                    <div className="w-8 h-8 rounded-full border-2 border-dark-bg bg-brand-primary text-dark-bg flex items-center justify-center text-[10px] font-black">
                                        +
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default AlumniNetwork;
