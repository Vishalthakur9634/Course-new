import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Plus, Search, Filter, TrendingUp, MessageSquare,
    Video, Calendar, Award, Clock, Lock, Globe, X, Send,
    FileText, Link as LinkIcon, UserPlus, Settings, Activity,
    ShieldCheck, Sparkles, Zap, ArrowRight
} from 'lucide-react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const StudyGroups = () => {
    const [activeTab, setActiveTab] = useState('discover');
    const [searchQuery, setSearchQuery] = useState('');
    const [communities, setCommunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchCommunities();
    }, [activeTab]);

    const fetchCommunities = async () => {
        try {
            setLoading(true);
            let endpoint = '/community/communities';
            if (activeTab === 'my-groups') {
                endpoint = '/community/communities/enrolled';
            }
            const { data } = await api.get(endpoint);
            setCommunities(data);
        } catch (error) {
            console.error('Error fetching communities:', error);
            toast.error('Network synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const handleJoinLeave = async (groupId) => {
        try {
            const { data } = await api.post(`/community/communities/${groupId}/join`);
            toast.success(data.joined ? 'Access Granted • Welcome' : 'Disconnection Complete');
            fetchCommunities();
        } catch (error) {
            toast.error('Synchronization protocol error');
        }
    };

    const handleOpenGroup = (groupId) => {
        navigate(`/community?selected=${groupId}`);
    };

    const stats = [
        { label: 'Active Nodes', value: communities.length, icon: Users },
        { label: 'Sync Hours', value: '45', icon: Activity },
        { label: 'Network Rank', value: '#3', icon: Award },
        { label: 'Contributions', value: '87', icon: Sparkles }
    ];

    const filteredGroups = communities.filter(group => {
        const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.description.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeTab === 'invitations') return false; // Handled separately below
        return matchesSearch;
    });

    const mockInvitations = [
        { id: 'inv_1', name: 'Neural Architects Elite', inviter: 'Sarah Chen', role: 'Lead Dev' },
        { id: 'inv_2', name: 'Quantum UI Collective', inviter: 'Leo Varis', role: 'UI Designer' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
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
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Syncing Network...</p>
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
                                <Users className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Collaborative Intelligence</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Study <span className="text-brand-primary">Groups.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Distributed knowledge networks for peer-driven mastery and collective problem-solving.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                        <div className="relative group flex-1 sm:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="SEARCH GROUPS..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                            />
                        </div>
                        {['instructor', 'admin', 'superadmin'].includes(user.role) && (
                            <Button
                                variant="primary"
                                icon={Plus}
                                onClick={() => toast('Navigate to Community Hub to create groups', { icon: '🚀' })}
                            >
                                CREATE GROUP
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
                    {['discover', 'my-groups', 'invitations'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative py-2 whitespace-nowrap ${activeTab === tab ? 'text-brand-primary' : 'text-dark-muted hover:text-white'
                                }`}
                        >
                            {tab === 'discover' && 'Discover'}
                            {tab === 'my-groups' && 'My Groups'}
                            {tab === 'invitations' && 'Invitations'}
                            {activeTab === tab && (
                                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                            )}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {activeTab === 'invitations' && (
                            mockInvitations.map((inv) => (
                                <motion.div key={inv.id} variants={itemVariants}>
                                    <Card glass padding="p-8" className="border-brand-primary/20 bg-brand-primary/5 flex flex-col justify-between h-full relative overflow-hidden group">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                                                <UserPlus size={20} />
                                            </div>
                                            <Badge variant="primary">PENDING SYNC</Badge>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-white italic tracking-tighter uppercase mb-2">{inv.name}</h3>
                                            <p className="text-[9px] text-dark-muted font-black uppercase tracking-widest mb-6">INVITED BY: {inv.inviter} • {inv.role}</p>
                                        </div>
                                        <div className="flex gap-3 mt-6">
                                            <button onClick={() => toast.success('Protocol Accepted • Accessing Hub')} className="flex-1 py-3 bg-brand-primary text-dark-bg rounded-xl text-[9px] font-black uppercase tracking-widest hover:brightness-110 transition-all">Accept</button>
                                            <button onClick={() => toast.error('Signal Rejected')} className="px-4 py-3 bg-white/5 text-dark-muted rounded-xl hover:text-white transition-all"><X size={16} /></button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))
                        )}

                        {filteredGroups.length > 0 ? filteredGroups.map((group) => (
                            <motion.div key={group._id} variants={itemVariants}>
                                <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all flex flex-col h-full relative group overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                    <div className="flex justify-between items-start mb-8 relative z-10">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${group.isPrivate ? 'bg-purple-500/10 border border-purple-500/30' : 'bg-brand-primary/10 border border-brand-primary/30'
                                            }`}>
                                            {group.isPrivate ? <Lock className="text-purple-500" size={24} /> : <Globe className="text-brand-primary" size={24} />}
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            {group.isOfficial && <Badge variant="primary" className="text-[8px]">OFFICIAL</Badge>}
                                            <Badge variant="ghost" className="text-[8px]">{group.category || 'GENERAL'}</Badge>
                                        </div>
                                    </div>

                                    <div className="space-y-4 flex-grow mb-8 relative z-10">
                                        <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-tight group-hover:text-brand-primary transition-colors">{group.name}</h3>
                                        <p className="text-dark-muted text-[11px] leading-relaxed font-medium opacity-80 min-h-[44px]">{group.description}</p>

                                        <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                                            <div>
                                                <p className="text-[8px] font-black text-dark-muted uppercase tracking-[0.3em] mb-1">Members</p>
                                                <p className="text-white font-black text-sm">{group.memberCount || 0}</p>
                                            </div>
                                            <div>
                                                <p className="text-[8px] font-black text-dark-muted uppercase tracking-[0.3em] mb-1">Status</p>
                                                <p className={`text-sm font-black ${group.members?.includes(user._id) ? 'text-green-400' : 'text-blue-400'}`}>
                                                    {group.members?.includes(user._id) ? 'JOINED' : 'OPEN'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 relative z-10">
                                        <Button
                                            variant={group.members?.includes(user._id) ? 'ghost' : 'primary'}
                                            className="w-full"
                                            icon={group.members?.includes(user._id) ? MessageSquare : UserPlus}
                                            onClick={() => {
                                                if (group.members?.includes(user._id)) {
                                                    handleOpenGroup(group._id);
                                                } else {
                                                    handleJoinLeave(group._id);
                                                }
                                            }}
                                        >
                                            {group.members?.includes(user._id) ? 'OPEN GROUP' : 'JOIN GROUP'}
                                        </Button>

                                        {group.members?.includes(user._id) && (
                                            <Button
                                                variant="ghost"
                                                className="w-full border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40"
                                                icon={X}
                                                onClick={() => handleJoinLeave(group._id)}
                                            >
                                                LEAVE GROUP
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        )) : (
                            <div className="col-span-full text-center py-32 bg-white/[0.02] rounded-3xl border-2 border-dashed border-white/5">
                                <Users size={64} className="text-dark-muted mx-auto mb-6 opacity-10" />
                                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-3">No Groups Detected</h3>
                                <p className="text-dark-muted text-[11px] font-medium uppercase tracking-widest opacity-60">Explore communities or create your own network</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default StudyGroups;
