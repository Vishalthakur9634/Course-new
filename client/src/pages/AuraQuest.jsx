import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap, Trophy, Target, Star, Shield,
    ChevronRight, Award, Flame, Users,
    Lock, CheckCircle2, TrendingUp, Sparkles,
    Medal, Crown, Activity, Compass, Globe
} from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const AuraQuest = () => {
    const [activeTab, setActiveTab] = useState('missions');
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({
        xp: 0,
        level: 1,
        streak: 0,
        rank: 'Novice Adept',
        missions: [],
        leaderboard: []
    });
    const { addToast } = useToast();

    const handleCompleteMission = async (missionId) => {
        try {
            const res = await api.post(`/gamification/complete-mission/${missionId}`);
            if (res.data) {
                addToast('Mission Protocol Liquidated • XP Synchronized', 'success');
                // Refresh data
                const xpRes = await api.get('/gamification/xp');
                setData(prev => ({
                    ...prev,
                    xp: xpRes.data.xp,
                    level: xpRes.data.level,
                    missions: xpRes.data.missions || []
                }));
            }
        } catch (error) {
            addToast('Mission synchronization failed', 'error');
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [xpRes, lbRes] = await Promise.all([
                    api.get('/gamification/xp'),
                    api.get('/gamification/leaderboard')
                ]);

                setData({
                    xp: xpRes.data.xp,
                    level: xpRes.data.level,
                    streak: xpRes.data.streak,
                    rank: xpRes.data.xp > 5000 ? 'Supernova' : 'Nebula Sage',
                    missions: xpRes.data.missions || [],
                    leaderboard: lbRes.data
                });
            } catch (error) {
                console.error("Error fetching quest data:", error);
                addToast('Failed to load mission protocols', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const iconMap = { Target, Zap, Shield, Star, Trophy, Compass, Globe };

    const getRankColor = (index) => {
        if (index === 0) return 'from-yellow-400 to-yellow-600 shadow-yellow-500/20';
        if (index === 1) return 'from-slate-300 to-slate-500 shadow-slate-400/20';
        if (index === 2) return 'from-amber-600 to-amber-800 shadow-amber-700/20';
        return 'from-white/5 to-white/10 shadow-black/20';
    };

    if (loading) return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
            <div className="relative">
                <div className="w-24 h-24 border border-brand-primary/20 rounded-full animate-ping" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="text-brand-primary animate-pulse" size={32} />
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#050505] text-white pb-32 pt-8 relative font-inter">
            {/* Dynamic Ambient Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div
                    animate={{
                        scale: activeTab === 'missions' ? 1 : 1.2,
                        opacity: activeTab === 'missions' ? 0.2 : 0.1
                    }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary blur-[160px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: activeTab === 'leaderboard' ? 1.2 : 1,
                        opacity: activeTab === 'leaderboard' ? 0.2 : 0.1
                    }}
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600 blur-[160px] rounded-full"
                />
                <div className="absolute inset-0 bg-grid-white/[0.02]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Global Stats Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-16">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-4"
                        >
                            <span className="px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-brand-primary">
                                System Status: Optimized
                            </span>
                            <span className="w-px h-4 bg-white/10" />
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                                <Activity size={10} className="text-green-500" /> Live Feed Active
                            </span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.85]"
                        >
                            Aura <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500">Quest</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white/40 text-sm md:text-lg font-medium mt-6 max-w-xl leading-relaxed"
                        >
                            The apex of competitive learning. Advance through neural tiers, liquidate complex missions, and secure your dominance in the global hierarchy.
                        </motion.p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-white/[0.02] p-5 rounded-[2rem] border border-white/5 backdrop-blur-3xl flex items-center gap-5 shadow-2xl group hover:border-brand-primary/30 transition-all"
                        >
                            <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center border border-brand-primary/20 shadow-inner group-hover:bg-brand-primary/20 transition-all">
                                <Flame className="text-brand-primary group-hover:animate-bounce" size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] text-white/30 font-black uppercase tracking-widest leading-none mb-2">STREAK</p>
                                <p className="text-2xl font-black italic tracking-tighter">{data.streak}D <span className="text-xs not-italic text-white/20 ml-1">CYCLE</span></p>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-brand-primary p-5 rounded-[2rem] flex items-center gap-5 shadow-[0_20px_40px_rgba(var(--brand-primary-rgb),0.2)]"
                        >
                            <div className="w-14 h-14 bg-black/20 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
                                <Zap className="text-white animate-pulse" size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] text-black/60 font-black uppercase tracking-widest leading-none mb-2">TOTAL RESONANCE</p>
                                <p className="text-2xl font-black italic text-black tracking-tighter">{data.xp.toLocaleString()} <span className="text-xs not-italic text-black/40 ml-1">XP</span></p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex gap-3 p-1.5 bg-white/[0.02] border border-white/5 rounded-2xl w-full md:w-max mb-12 backdrop-blur-3xl relative">
                    {['missions', 'leaderboard', 'vault'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all relative ${activeTab === tab
                                ? 'text-black z-10'
                                : 'text-white/40 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="activeTabSlot"
                                    className="absolute inset-0 bg-brand-primary rounded-xl -z-10 shadow-lg shadow-brand-primary/20"
                                />
                            )}
                            {tab}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'vault' && (
                        <motion.div
                            key="vault"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/[0.01] border border-white/5 rounded-[3rem] p-12 backdrop-blur-3xl"
                        >
                            <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
                                <div>
                                    <h2 className="text-4xl font-black italic uppercase tracking-tighter">Neural <span className="text-brand-primary">Vault</span></h2>
                                    <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mt-2 italic shadow-white/5">Secured Artifacts and Performance Credentials</p>
                                </div>
                                <div className="px-8 py-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-6">
                                    <div className="text-center">
                                        <p className="text-[8px] font-black text-white/30 uppercase mb-1">UNLOCKED</p>
                                        <p className="text-xl font-black italic">12/48</p>
                                    </div>
                                    <div className="w-px h-8 bg-white/10" />
                                    <div className="text-center">
                                        <p className="text-[8px] font-black text-white/30 uppercase mb-1">RARITY SCORE</p>
                                        <p className="text-xl font-black italic text-brand-primary">852</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                                {[
                                    { icon: Medal, label: 'Early Adopter', color: 'text-brand-primary' },
                                    { icon: Target, label: 'Precision Operator', color: 'text-purple-500' },
                                    { icon: Zap, label: 'Shock Factor', color: 'text-yellow-500' },
                                    { icon: Shield, label: 'Guardian Node', color: 'text-blue-500' },
                                    { icon: Flame, label: 'Heatseeker', color: 'text-orange-500' },
                                    { icon: Crown, label: 'High Command', color: 'text-stellar-gold' }
                                ].map((badge, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="flex flex-col items-center gap-4 group cursor-pointer"
                                    >
                                        <div className={`w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center ${badge.color} group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all shadow-2xl relative`}>
                                            <div className="absolute inset-0 bg-transparent rounded-full group-hover:bg-brand-primary/5 blur-xl transition-all" />
                                            <badge.icon size={40} className="relative z-10" />
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">{badge.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'missions' && (
                        <motion.div
                            key="missions"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {data.missions.length > 0 ? data.missions.map((mission, idx) => {
                                const Icon = iconMap[mission.icon] || Target;
                                return (
                                    <motion.div
                                        key={mission.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ y: -10 }}
                                        className="group bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 hover:border-brand-primary/40 transition-all shadow-xl backdrop-blur-3xl flex flex-col h-full relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-[40px] rounded-full group-hover:bg-brand-primary/10 transition-all" />

                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="flex justify-between items-start mb-8">
                                                <div className="w-16 h-16 bg-black border border-white/5 rounded-2xl flex items-center justify-center group-hover:border-brand-primary/30 transition-all shadow-2xl">
                                                    <Icon className="text-brand-primary group-hover:scale-110 transition-all" size={32} />
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">REWARD</span>
                                                    <span className="text-sm font-black italic text-brand-primary flex items-center gap-1">
                                                        <Zap size={14} /> +{mission.reward} XP
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="mb-8">
                                                <h3 className="text-2xl font-black italic uppercase mb-3 tracking-tighter group-hover:text-brand-primary transition-colors">{mission.title}</h3>
                                                <p className="text-white/40 text-sm leading-relaxed font-medium line-clamp-2">{mission.desc}</p>
                                            </div>

                                            <div className="mt-auto space-y-6">
                                                <div className="space-y-3">
                                                    <div className="flex justify-between items-end">
                                                        <span className="text-[10px] font-black tracking-[0.2em] text-white/30 uppercase">Integrity Level</span>
                                                        <span className="text-sm font-black italic tracking-tighter">{mission.progress}%</span>
                                                    </div>
                                                    <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/5">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${mission.progress}%` }}
                                                            transition={{ duration: 1.5, ease: "circOut" }}
                                                            className="h-full bg-gradient-to-r from-brand-primary to-purple-500 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.5)]"
                                                        />
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => !mission.completed && handleCompleteMission(mission.id)}
                                                    disabled={mission.completed}
                                                    className={`w-full py-4 border rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-xl group/btn flex items-center justify-center gap-3 ${mission.completed
                                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 cursor-default shadow-emerald-500/5'
                                                        : 'bg-white/5 border-white/10 hover:bg-brand-primary hover:text-black hover:border-brand-primary'
                                                        }`}
                                                >
                                                    {mission.completed ? (
                                                        <>
                                                            <CheckCircle2 size={14} />
                                                            Protocol Liquidated
                                                        </>
                                                    ) : (
                                                        <>
                                                            Initiate Protocol
                                                            <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            }) : (
                                <div className="col-span-full py-32 text-center bg-white/[0.01] border border-dashed border-white/10 rounded-[3rem]">
                                    <Activity className="mx-auto text-white/10 mb-6" size={48} />
                                    <p className="text-white/20 font-black uppercase tracking-[0.3em] italic">Awaiting New Neural Missions...</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'leaderboard' && (
                        <motion.div
                            key="leaderboard"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/[0.01] border border-white/5 rounded-[3rem] overflow-hidden backdrop-blur-3xl shadow-3xl"
                        >
                            <div className="p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-white/[0.02] to-transparent">
                                <div>
                                    <h2 className="text-3xl font-black italic uppercase tracking-tighter">Global <span className="text-brand-primary underline decoration-brand-primary/20">Hierarchy</span></h2>
                                    <p className="text-white/30 text-xs font-medium mt-1">Real-time status of top-tier performers across the network.</p>
                                </div>
                                <div className="flex items-center gap-4 bg-black/40 px-6 py-3 rounded-2xl border border-white/5">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-dark-layer overflow-hidden">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-[10px] font-black uppercase tracking-[0.15em] text-white/50">
                                        <span className="text-white">1,248</span> Active Nodes
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 md:p-10">
                                <div className="space-y-4">
                                    {data.leaderboard.map((user, idx) => (
                                        <motion.div
                                            key={user._id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            whileHover={{ scale: 1.01 }}
                                            className={`group p-5 md:p-7 rounded-[2.5rem] flex items-center justify-between transition-all relative overflow-hidden ${user.isCurrentUser
                                                ? 'bg-brand-primary shadow-2xl shadow-brand-primary/20 ring-1 ring-white/20'
                                                : 'bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-white/10'
                                                }`}
                                        >
                                            <div className="flex items-center gap-8 relative z-10">
                                                <div className="flex items-center justify-center w-12 text-2xl font-black italic">
                                                    {idx === 0 ? <Crown className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" size={32} /> :
                                                        idx === 1 ? <Medal className="text-slate-400" size={28} /> :
                                                            idx === 2 ? <Medal className="text-amber-700" size={28} /> :
                                                                <span className={user.isCurrentUser ? 'text-black' : 'text-white/20'}>#{idx + 1}</span>}
                                                </div>

                                                <div className="relative">
                                                    <div className={`absolute -inset-1.5 bg-gradient-to-tr ${getRankColor(idx)} rounded-2xl blur-sm opacity-50 group-hover:opacity-100 transition-opacity`} />
                                                    <img
                                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                                                        className="w-14 h-14 md:w-20 md:h-20 rounded-2xl object-cover border-2 border-white/10 relative z-10 bg-black"
                                                        alt=""
                                                    />
                                                    {idx === 0 && (
                                                        <motion.div
                                                            animate={{ rotate: 360 }}
                                                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                            className="absolute -top-3 -right-3 text-yellow-500 z-20"
                                                        >
                                                            <Sparkles size={24} />
                                                        </motion.div>
                                                    )}
                                                </div>

                                                <div>
                                                    <h4 className={`font-black italic text-xl md:text-2xl tracking-tighter uppercase ${user.isCurrentUser ? 'text-black' : 'text-white'}`}>
                                                        {user.name} {user.isCurrentUser && (
                                                            <span className="text-[10px] not-italic bg-black/10 px-3 py-1 rounded-full ml-3 ring-1 ring-black/5 uppercase tracking-widest">Self</span>
                                                        )}
                                                    </h4>
                                                    <div className="flex items-center gap-3 mt-1.5">
                                                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${user.isCurrentUser ? 'text-black/60' : 'text-white/40'}`}>
                                                            {user.xp > 10000 ? 'Architect Prime' : user.xp > 5000 ? 'Nebula Adept' : 'Neural Novice'}
                                                        </span>
                                                        <span className={`w-1 h-1 rounded-full ${user.isCurrentUser ? 'bg-black/20' : 'bg-white/10'}`} />
                                                        <span className={`text-[10px] font-black flex items-center gap-2 uppercase tracking-[0.2em] ${user.isCurrentUser ? 'text-black/60' : 'text-green-500'}`}>
                                                            <Activity size={10} /> Active
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="text-right relative z-10">
                                                <p className={`text-3xl md:text-5xl font-black italic tracking-tighter leading-none ${user.isCurrentUser ? 'text-black' : 'text-brand-primary'}`}>
                                                    {user.xp.toLocaleString()}
                                                </p>
                                                <p className={`text-[10px] uppercase font-black tracking-[0.3em] mt-1 ${user.isCurrentUser ? 'text-black/40' : 'text-white/20'}`}>Aura Pts</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AuraQuest;
