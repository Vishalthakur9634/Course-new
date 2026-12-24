import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Star, Calendar, MessageCircle, Shield,
    ArrowRight, Search, Filter, Award, Target,
    Bookmark, Zap, CheckCircle, X, Loader2, Sparkles,
    ShieldCheck, Activity, Video, Clock, DollarSign
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import { getAssetUrl } from '../utils/urlUtils';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';

const MentorshipHub = () => {
    const [selectedTab, setSelectedTab] = useState('browse');
    const [searchQuery, setSearchQuery] = useState('');
    const [mentors, setMentors] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [bookingData, setBookingData] = useState({ topic: '', date: '' });
    const [isBooking, setIsBooking] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        fetchMentors();
        fetchSessions();
    }, [searchQuery]);

    const fetchMentors = async () => {
        try {
            setLoading(true);
            const { data } = await api.get(`/users/instructors/mentors?search=${searchQuery}`);
            setMentors(data);
        } catch (error) {
            console.error('Error fetching mentors:', error);
            toast.error('Expert synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const fetchSessions = async () => {
        try {
            const { data } = await api.get('/mentorship/sessions');
            setSessions(data);
        } catch (error) {
            console.error('Error fetching sessions:', error);
        }
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        try {
            setIsBooking(true);
            await api.post('/mentorship/book', {
                mentorId: selectedMentor._id,
                topic: bookingData.topic,
                scheduledDate: bookingData.date,
                price: 80
            });
            toast.success('Consultation Request Transmitted');
            setShowBookingModal(false);
            setBookingData({ topic: '', date: '' });
            fetchSessions();
        } catch (error) {
            toast.error('Booking protocol error');
        } finally {
            setIsBooking(false);
        }
    };

    const stats = [
        { label: 'Verified Mentors', value: mentors.length, icon: ShieldCheck },
        { label: 'Active Sessions', value: sessions.length, icon: Activity },
        { label: 'Network Score', value: '4.98', icon: Star },
        { label: 'Expert Nodes', value: mentors.filter(m => m.isOnline).length || '12', icon: Zap }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    if (loading && mentors.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Connecting to Expert Network...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full -mr-96 -mt-96 pointer-events-none" />

            <div className="relative z-10 space-y-16">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Users className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Industry Guidance Protocol</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Mentor <span className="text-brand-primary">Hub.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Accelerate your career trajectory with high-fidelity mental models from industry pioneers.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                        <div className="relative group flex-1 sm:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-brand-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="FIND EXPERTISE (E.G. REACT)..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                            />
                        </div>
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
                    {['browse', 'my-mentors', 'bookings'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setSelectedTab(tab)}
                            className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative py-2 whitespace-nowrap ${selectedTab === tab ? 'text-brand-primary' : 'text-dark-muted hover:text-white'
                                }`}
                        >
                            {tab.replace('-', ' ')}
                            {selectedTab === tab && (
                                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary" />
                            )}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <AnimatePresence mode="wait">
                    {selectedTab === 'my-mentors' && (
                        <motion.div
                            key="my-mentors"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            {mentors.filter(m => m.followers?.includes(JSON.parse(localStorage.getItem('user') || '{}')._id)).length > 0 ? (
                                mentors.filter(m => m.followers?.includes(JSON.parse(localStorage.getItem('user') || '{}')._id)).map((mentor) => (
                                    <motion.div key={mentor._id} variants={itemVariants}>
                                        <Card glass padding="p-10" className="border-brand-primary/20 bg-brand-primary/5 transition-all group flex flex-col h-full relative overflow-hidden">
                                            <div className="flex justify-between items-start mb-10">
                                                <img
                                                    src={mentor.avatar ? getAssetUrl(mentor.avatar) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.name}`}
                                                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-primary/30"
                                                    alt={mentor.name}
                                                />
                                                <Badge variant="primary" className="text-[8px]">SYNCED</Badge>
                                            </div>
                                            <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-2">{mentor.name}</h3>
                                            <p className="text-dark-muted text-[10px] uppercase font-bold tracking-widest mb-6">{mentor.specialization || 'SENIOR EXPERT'}</p>
                                            <div className="flex gap-2 mb-8">
                                                <button onClick={() => navigate(`/messages?user=${mentor._id}`)} className="flex-1 py-3 bg-white/5 rounded-xl text-[9px] font-black uppercase text-white hover:bg-white/10 transition-all">Message</button>
                                                <button onClick={() => { setSelectedMentor(mentor); setShowBookingModal(true); }} className="flex-1 py-3 bg-brand-primary/10 rounded-xl text-[9px] font-black uppercase text-brand-primary hover:bg-brand-primary/20 transition-all border border-brand-primary/20">Book Session</button>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-32 text-center bg-white/[0.01] border border-dashed border-white/10 rounded-[3rem]">
                                    <Users className="mx-auto text-white/10 mb-6" size={48} />
                                    <p className="text-white/20 font-black uppercase tracking-[0.3em] italic">No active expert connections detected.</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {selectedTab === 'browse' && (
                        <motion.div
                            key="browse"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        >
                            {mentors.map((mentor) => (
                                <motion.div key={mentor._id} variants={itemVariants}>
                                    <Card glass padding="p-10" className="border-white/5 hover:border-brand-primary/40 transition-all group flex flex-col h-full relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-[50px] -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />

                                        <div className="flex justify-between items-start mb-10">
                                            <div className="relative">
                                                <img
                                                    src={mentor.avatar ? getAssetUrl(mentor.avatar) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.name}`}
                                                    className="w-20 h-20 rounded-3xl object-cover ring-4 ring-white/5 group-hover:ring-brand-primary/30 transition-all shadow-2xl"
                                                    alt={mentor.name}
                                                />
                                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-[#0a0a0a] shadow-lg animate-pulse" />
                                            </div>
                                            <div className="flex flex-col items-end gap-3 text-right">
                                                <div className="flex items-center gap-1.5 text-stellar-gold font-black text-sm">
                                                    <Star size={16} fill="currentColor" />
                                                    <span>{mentor.rating || '4.9'}</span>
                                                </div>
                                                <Badge variant="ghost" className="text-[8px]">{mentor.specialization || 'SENIOR ARCHITECT'}</Badge>
                                            </div>
                                        </div>

                                        <div className="space-y-4 flex-grow mb-10">
                                            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none group-hover:text-brand-primary transition-colors">{mentor.name}</h3>
                                            <p className="text-dark-muted text-[11px] leading-relaxed font-medium opacity-80 min-h-[44px]">{mentor.bio || 'Professional industry mentor specializing in high-performance architecture and technical leadership.'}</p>

                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {(mentor.skills || ['React', 'System Design', 'Node.js']).slice(0, 3).map(skill => (
                                                    <Badge key={skill} variant="ghost" className="text-[8px] bg-white/5">{skill}</Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            icon={Zap}
                                            onClick={() => { setSelectedMentor(mentor); setShowBookingModal(true); }}
                                        >
                                            INITIALIZE SESSION
                                        </Button>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {selectedTab === 'bookings' && (
                        <motion.div
                            key="bookings"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {sessions.map((session) => (
                                <motion.div key={session._id} variants={itemVariants}>
                                    <Card glass padding="p-8" className="border-white/5 relative overflow-hidden group">
                                        <div className="flex justify-between items-start mb-6">
                                            <Badge variant={session.status === 'scheduled' ? 'primary' : 'ghost'}>
                                                {session.status.toUpperCase()}
                                            </Badge>
                                            <div className="text-[9px] font-black text-dark-muted uppercase tracking-[0.3em]">
                                                {new Date(session.scheduledDate).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none mb-4">{session.topic}</h3>
                                        <div className="flex items-center gap-3 mb-8">
                                            <Users size={16} className="text-brand-primary" />
                                            <span className="text-[10px] font-black text-white/60 tracking-widest uppercase">Expert: {session.mentorId?.name}</span>
                                        </div>

                                        <div className="w-full h-px bg-white/5 mb-8" />

                                        <div className="flex items-center justify-between text-[10px] font-black text-white/40 uppercase tracking-widest">
                                            <span className="flex items-center gap-2"><Target size={14} className="text-brand-primary" /> VALIDATED SESSION</span>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 p-0 px-4 text-[9px] hover:bg-brand-primary/10"
                                                icon={Calendar}
                                                onClick={() => {
                                                    setSelectedMentor(session.mentorId);
                                                    setBookingData({ topic: session.topic, date: session.scheduledDate.split('T')[0] });
                                                    setShowBookingModal(true);
                                                    toast.success('Loading session configuration...');
                                                }}
                                            >
                                                RESCHEDULE
                                            </Button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* MODALS */}
            <AnimatePresence>
                {showBookingModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                            onClick={() => setShowBookingModal(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-xl bg-[#0a0a0a] border border-brand-primary/30 rounded-[3rem] shadow-[0_0_80px_rgba(var(--brand-primary-rgb),0.2)] overflow-hidden"
                        >
                            <div className="p-10 space-y-10">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <Badge variant="primary">Access Request</Badge>
                                        <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">Initialize <span className="text-brand-primary">Session.</span></h2>
                                        <p className="text-[10px] text-dark-muted font-black uppercase tracking-widest leading-relaxed">TARGET NODE: {selectedMentor?.name}</p>
                                    </div>
                                    <button onClick={() => setShowBookingModal(false)} className="text-dark-muted hover:text-white"><X size={28} /></button>
                                </div>

                                <form onSubmit={handleBooking} className="space-y-8">
                                    <div className="space-y-6">
                                        <Input
                                            label="CONSULTATION TOPIC"
                                            required
                                            placeholder="Architecture, System Design, Career..."
                                            value={bookingData.topic}
                                            onChange={e => setBookingData({ ...bookingData, topic: e.target.value })}
                                        />
                                        <Input
                                            label="DEPLOYMENT TIMESTAMP"
                                            type="datetime-local"
                                            required
                                            value={bookingData.date}
                                            onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                                        />
                                    </div>

                                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                            <span className="text-dark-muted">Session Rate</span>
                                            <span className="text-white">$80.00</span>
                                        </div>
                                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest border-t border-white/5 pt-3">
                                            <span className="text-brand-primary">Network Fee</span>
                                            <span className="text-brand-primary">INCLUDED</span>
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        variant="primary"
                                        size="lg"
                                        className="w-full"
                                        loading={isBooking}
                                        icon={Zap}
                                    >
                                        CONFIRM CONSULTATION
                                    </Button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MentorshipHub;
