import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Award, Trophy, Star, Zap, Target, Gift, Crown, Medal,
    TrendingUp, Calendar, Check, Lock, Flame, Sparkles, Clock,
    Users, ShieldCheck, Gem, Rocket
} from 'lucide-react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const AchievementsHub = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [loading, setLoading] = useState(true);
    const [gamification, setGamification] = useState(null);
    const [challenges, setChallenges] = useState([]);
    const [badges, setBadges] = useState([]);
    const [rewards, setRewards] = useState([]);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            const [gamRes, challengesRes, badgesRes, rewardsRes] = await Promise.all([
                api.get('/gamification/xp'),
                api.get('/gamification/challenges'),
                api.get('/gamification/badges'),
                api.get('/gamification/rewards')
            ]);

            setGamification(gamRes.data);
            setChallenges(challengesRes.data);
            setBadges(badgesRes.data);
            setRewards(rewardsRes.data);
        } catch (error) {
            console.error('Error fetching achievements:', error);
            toast.error('System desynchronization detected');
        } finally {
            setLoading(false);
        }
    };

    const handleRedeemReward = async (reward) => {
        if (currentXP < reward.cost) {
            toast.error('Insufficient XP reserves');
            return;
        }
        try {
            await api.post('/gamification/redeem', { rewardId: reward.id, costXp: reward.cost });
            toast.success(`${reward.name} • Access Granted`);
            fetchAllData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Redemption protocol failure');
        }
    };

    const iconMap = {
        Star, Flame, Trophy, Crown, Award, Target, Gift, Users, Gem, Rocket
    };

    const stats = [
        { label: 'Total XP', value: gamification?.xp || 0, icon: Zap, color: 'brand-primary' },
        { label: 'Level', value: `Lvl ${gamification?.level || 1}`, icon: Trophy, color: 'purple-500' },
        { label: 'Badges', value: `${badges.filter(b => b.unlocked).length}/${badges.length}`, icon: Award, color: 'blue-500' },
        { label: 'Global Rank', value: '#234', icon: TrendingUp, color: 'green-500' }
    ];

    const userLevel = gamification?.level || 1;
    const currentXP = gamification?.xp || 0;
    const nextLevelXP = gamification?.nextLevelXp || 1000;
    const prevLevelXP = (userLevel - 1) * 1000;
    const levelProgress = ((currentXP - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100;

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-yellow-500/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Loading Protocol...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-yellow-500/5 blur-[130px] rounded-full -mr-48 -mt-48 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-purple-500/5 blur-[130px] rounded-full -ml-48 -mb-48 pointer-events-none" />

            <div className="relative z-10 space-y-16">
                {/* HEADER CARD */}
                <Card glass padding="p-10 md:p-12" className="border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Sparkles size={120} className="text-yellow-500" />
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 relative z-10">
                        <div className="flex items-center gap-10">
                            <div className="relative group/level">
                                <div className="absolute inset-0 bg-yellow-500 blur-2xl opacity-20 group-hover/level:opacity-40 transition-opacity" />
                                <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center relative shadow-[0_0_40px_rgba(251,191,36,0.2)]">
                                    <Crown size={56} className="text-white drop-shadow-lg" />
                                </div>
                                <div className="absolute -bottom-3 -right-3 w-14 h-14 rounded-3xl bg-dark-bg flex items-center justify-center border-4 border-yellow-500 text-2xl font-black text-yellow-500 shadow-xl">
                                    {userLevel}
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <Badge variant="primary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">ASCENDED TIER</Badge>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className={i <= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-white/10'} />)}
                                    </div>
                                </div>
                                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2 italic uppercase">
                                    Achievement <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Hub.</span>
                                </h1>
                                <p className="text-dark-muted text-xl font-medium">Rank <span className="text-white font-bold">#234</span> Global • Top 2% Elite</p>
                            </div>
                        </div>

                        <div className="flex-1 max-w-md w-full">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-white uppercase tracking-widest">Protocol Evolution</span>
                                    <span className="text-xs text-dark-muted font-medium tracking-tight">Leveling Sequence Active</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-black text-yellow-500">{nextLevelXP - currentXP}</span>
                                    <span className="text-xs font-bold text-dark-muted uppercase ml-2">XP To Next</span>
                                </div>
                            </div>
                            <div className="h-4 bg-white/5 rounded-full p-1 border border-white/5 relative overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.max(2, levelProgress)}%` }}
                                    transition={{ duration: 1.5, ease: 'circOut' }}
                                    className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600 rounded-full shadow-[0_0_20px_rgba(251,191,36,0.3)]"
                                />
                            </div>
                        </div>
                    </div>
                </Card>

                {/* STATS */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-8" className="border-white/5 hover:border-yellow-500/20 transition-all flex flex-col justify-between h-32 relative overflow-hidden group">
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

                {/* TABS */}
                <div className="flex items-center gap-8 border-b border-white/5 pb-4 overflow-x-auto no-scrollbar">
                    {['all', 'badges', 'challenges', 'rewards'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative py-2 whitespace-nowrap ${activeTab === tab ? 'text-yellow-500' : 'text-dark-muted hover:text-white'
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            {activeTab === tab && (
                                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500" />
                            )}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <AnimatePresence mode="wait">
                    <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                        {/* BADGES */}
                        {(activeTab === 'all' || activeTab === 'badges') && (
                            <section className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <Medal className="text-yellow-500" size={24} />
                                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">Badge Vault</h2>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                                    {badges.map((badge) => {
                                        const Icon = iconMap[badge.icon] || Star;
                                        return (
                                            <motion.div key={badge.id} whileHover={{ scale: badge.unlocked ? 1.05 : 1 }}>
                                                <Card glass padding="p-8" className={`border text-center transition-all group relative ${badge.unlocked ? `border-${badge.color}-500/40 hover:border-${badge.color}-500/60` : 'border-white/5 opacity-40 grayscale'
                                                    }`}>
                                                    {!badge.unlocked && (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-dark-bg/60 backdrop-blur-[2px] z-20 rounded-2xl">
                                                            <Lock size={24} className="text-dark-muted" />
                                                        </div>
                                                    )}
                                                    <div className={`w-20 h-20 rounded-[2rem] bg-gradient-to-br from-${badge.color}-500/20 to-transparent border border-${badge.color}-500/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                                        <Icon size={32} className={`text-${badge.color}-500`} />
                                                    </div>
                                                    <h3 className="text-base font-black text-white mb-1 tracking-tight">{badge.name}</h3>
                                                    {badge.unlocked && badge.date ? (
                                                        <p className="text-[10px] font-bold text-dark-muted uppercase tracking-widest">{new Date(badge.date).toLocaleDateString()}</p>
                                                    ) : (
                                                        <p className="text-[10px] font-bold text-dark-muted uppercase tracking-widest">Locked</p>
                                                    )}
                                                </Card>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </section>
                        )}

                        {/* CHALLENGES */}
                        {(activeTab === 'all' || activeTab === 'challenges') && (
                            <section className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <Target className="text-yellow-500" size={24} />
                                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">Active Missions</h2>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {challenges.map((challenge) => (
                                        <Card key={challenge.id} glass padding="p-8" className="border-white/5 hover:border-yellow-500/20 transition-all">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <h3 className="text-lg font-bold text-white mb-1">{challenge.title}</h3>
                                                    <p className="text-sm text-dark-muted">{challenge.description}</p>
                                                </div>
                                                <Badge variant="primary" className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30">
                                                    +{challenge.xp} XP
                                                </Badge>
                                            </div>
                                            <div className="mb-3">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-semibold text-dark-muted">Progress</span>
                                                    <span className="text-sm font-bold text-yellow-500">{challenge.progress}/{challenge.goal}</span>
                                                </div>
                                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(challenge.progress / challenge.goal) * 100}%` }}
                                                        className="h-full bg-gradient-to-r from-yellow-500 to-purple-500"
                                                    />
                                                </div>
                                            </div>
                                            {challenge.status === 'completed' && (
                                                <Badge variant="ghost" className="bg-green-500/10 text-green-400 border-green-500/20">
                                                    <Check size={12} className="mr-1" /> Completed
                                                </Badge>
                                            )}
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* REWARDS */}
                        {(activeTab === 'all' || activeTab === 'rewards') && (
                            <section className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <Gift className="text-yellow-500" size={24} />
                                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">XP Marketplace</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {rewards.map((reward) => (
                                        <Card key={reward.id} glass padding="p-8 md:p-10" className="border-white/5 hover:border-yellow-500/20 transition-all flex flex-col h-full">
                                            <div className="flex items-center gap-3 mb-6">
                                                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                                    <Gift size={24} className="text-yellow-500" />
                                                </div>
                                                <Badge variant="ghost" className="text-[8px]">{reward.type.toUpperCase()}</Badge>
                                            </div>
                                            <h3 className="text-xl font-black text-white mb-2">{reward.name}</h3>
                                            <p className="text-dark-muted text-sm mb-auto">Unlock exclusive benefits with {reward.cost} XP</p>
                                            <div className="mt-8">
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className="text-[10px] font-black text-dark-muted uppercase tracking-widest">Cost</span>
                                                    <span className="text-2xl font-black text-yellow-500">{reward.cost} <span className="text-xs">XP</span></span>
                                                </div>
                                                <Button
                                                    variant={currentXP >= reward.cost && reward.available ? 'primary' : 'ghost'}
                                                    className={`w-full ${!reward.available && 'opacity-50 cursor-not-allowed'}`}
                                                    onClick={() => reward.available && handleRedeemReward(reward)}
                                                    disabled={!reward.available || currentXP < reward.cost}
                                                >
                                                    {!reward.available ? 'REDEEMED' : currentXP >= reward.cost ? 'REDEEM NOW' : 'INSUFFICIENT XP'}
                                                </Button>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AchievementsHub;
