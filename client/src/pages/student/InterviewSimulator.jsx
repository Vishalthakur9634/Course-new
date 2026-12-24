import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Terminal, Send, Mic, Award, RefreshCw, ChevronRight,
    Brain, Cpu, MessageSquare, Briefcase, Zap,
    ShieldCheck, Activity, Target, ArrowRight,
    Search, BarChart3, Binary, Layers, Users
} from 'lucide-react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';

const InterviewSimulator = () => {
    const [step, setStep] = useState('setup'); // setup, interview, result
    const [role, setRole] = useState('Software Engineer');
    const [difficulty, setDifficulty] = useState('Junior');
    const [session, setSession] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const scrollRef = useRef(null);
    const navigate = useNavigate();

    const roles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Product Manager', 'UX Designer'];
    const difficulties = ['Junior', 'Mid-Level', 'Senior'];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [session?.transcript]);

    const startSession = async () => {
        try {
            setLoading(true);
            const { data } = await api.post('/ai-interview/start', { role, difficulty });
            setSession(data);
            setStep('interview');
            toast.success('Simulation protocols initialized');
        } catch (error) {
            toast.error('Simulation initialization failed');
        } finally {
            setLoading(false);
        }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!message.trim() || isSubmitting) return;

        const currentMsg = message;
        setMessage('');
        setIsSubmitting(true);

        // Optimistic UI
        const optimisticTranscript = [...session.transcript, { speaker: 'User', text: currentMsg }];
        setSession(prev => ({ ...prev, transcript: optimisticTranscript }));

        try {
            const { data } = await api.post('/ai-interview/message', {
                sessionId: session._id,
                message: currentMsg
            });
            setSession(data);
            if (data.status === 'completed') {
                setTimeout(() => setStep('result'), 2000);
            }
        } catch (error) {
            toast.error('Neural transmission interrupted');
        } finally {
            setIsSubmitting(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1600px] mx-auto relative overflow-hidden">
            {/* AMBIENT BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-brand-primary/5 blur-[150px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-primary/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 h-full flex flex-col">
                {/* HEADER */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 mb-16">
                    <div className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary/40 flex items-center justify-center shadow-2xl shadow-brand-primary/20">
                                <Brain className="text-dark-bg" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary">Neural Trainer v1.4</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Interview <span className="text-brand-primary">Simulator.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Hone your technical and behavioral protocols against our high-fidelity recruitment AI.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">Sim-System: Online</span>
                        </div>
                    </div>
                </header>

                <AnimatePresence mode='wait'>
                    {step === 'setup' && (
                        <motion.div
                            key="setup"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, y: -20 }}
                            className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 pt-10"
                        >
                            <motion.div variants={itemVariants} className="space-y-10">
                                <div className="space-y-4">
                                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase flex items-center gap-3">
                                        <Target className="text-brand-primary" size={24} />
                                        Target Role Protocol
                                    </h2>
                                    <div className="grid grid-cols-1 gap-4">
                                        {roles.map(r => (
                                            <button
                                                key={r}
                                                onClick={() => setRole(r)}
                                                className={`group flex items-center justify-between p-6 rounded-[2rem] border transition-all ${role === r
                                                    ? 'bg-brand-primary/10 border-brand-primary shadow-2xl shadow-brand-primary/10 pl-10'
                                                    : 'bg-white/5 border-white/5 hover:border-white/10 text-dark-muted hover:text-white'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${role === r ? 'bg-brand-primary text-dark-bg' : 'bg-white/5'}`}>
                                                        <Briefcase size={16} />
                                                    </div>
                                                    <span className="font-black text-xs uppercase tracking-[0.2em]">{r}</span>
                                                </div>
                                                {role === r && <ChevronRight size={18} className="text-brand-primary" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div variants={itemVariants} className="space-y-10">
                                <div className="space-y-4">
                                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase flex items-center gap-3">
                                        <Activity className="text-brand-primary" size={24} />
                                        Difficulty Intensity
                                    </h2>
                                    <div className="grid grid-cols-3 gap-6">
                                        {difficulties.map(d => (
                                            <button
                                                key={d}
                                                onClick={() => setDifficulty(d)}
                                                className={`p-10 rounded-[2.5rem] border flex flex-col items-center justify-center gap-6 transition-all ${difficulty === d
                                                    ? 'bg-brand-primary/10 border-brand-primary shadow-2xl shadow-brand-primary/10 scale-[1.05]'
                                                    : 'bg-white/5 border-white/5 hover:border-white/10 text-dark-muted hover:text-white'
                                                    }`}
                                            >
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${difficulty === d ? 'bg-brand-primary text-dark-bg shadow-xl shadow-brand-primary/20' : 'bg-white/5'}`}>
                                                    <Award size={28} />
                                                </div>
                                                <span className="font-black text-[10px] uppercase tracking-widest">{d}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-10">
                                    <Card glass padding="p-8" className="border-brand-primary/20 bg-brand-primary/5">
                                        <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Simulation Readiness</p>
                                        <h4 className="text-lg font-black text-white uppercase italic tracking-tight mb-8">System optimized for {role} at {difficulty} level.</h4>
                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-full"
                                            loading={loading}
                                            onClick={startSession}
                                            icon={Zap}
                                        >
                                            INITIALIZE SIMULATION
                                        </Button>
                                    </Card>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}

                    {step === 'interview' && session && (
                        <motion.div
                            key="interview"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="max-w-5xl mx-auto w-full h-[75vh] flex flex-col bg-[#0a0a0a] rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl relative"
                        >
                            {/* CRT/GLAZE EFFECTS */}
                            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-20" />
                            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-brand-primary/[0.03] to-transparent animate-scan z-20" style={{ backgroundSize: '100% 4px' }} />

                            {/* TOP BAR */}
                            <div className="px-8 py-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02] z-30">
                                <div className="flex items-center gap-4">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                                    </div>
                                    <div className="h-4 w-px bg-white/10 mx-2" />
                                    <div className="flex items-center gap-3">
                                        <Binary className="text-brand-primary" size={14} />
                                        <span className="font-mono text-[9px] font-black uppercase text-brand-primary tracking-[0.2em]">Neural_Link // Active_Input</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-mono text-[9px] font-black text-dark-muted uppercase tracking-widest">{role.replace(' ', '_')}</span>
                                    <Badge variant="ghost" className="bg-brand-primary/10 border-brand-primary/20 text-brand-primary text-[8px]">{difficulty.toUpperCase()} ARCHITECTURE</Badge>
                                </div>
                            </div>

                            {/* CHAT AREA */}
                            <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar scroll-smooth z-10">
                                {session.transcript.map((t, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: t.speaker === 'AI' ? -10 : 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className={`flex ${t.speaker === 'AI' ? 'justify-start' : 'justify-end'}`}
                                    >
                                        <div className={`max-w-[75%] space-y-3 ${t.speaker === 'AI' ? 'items-start' : 'items-end'}`}>
                                            <div className={`flex items-center gap-3 mb-1 ${t.speaker === 'AI' ? 'flex-row' : 'flex-row-reverse'}`}>
                                                <div className={`w-6 h-6 rounded flex items-center justify-center ${t.speaker === 'AI' ? 'bg-brand-primary/10 text-brand-primary' : 'bg-white/10 text-white'}`}>
                                                    {t.speaker === 'AI' ? <Cpu size={12} /> : <Users size={12} />}
                                                </div>
                                                <span className="text-[9px] font-black uppercase tracking-widest text-dark-muted opacity-60">
                                                    {t.speaker === 'AI' ? 'Recruitment_AI' : 'Core_User'}
                                                </span>
                                            </div>
                                            <div className={`p-8 rounded-[2rem] font-medium text-sm leading-relaxed ${t.speaker === 'AI'
                                                ? 'bg-white/5 border border-white/5 text-white/80 rounded-tl-none pr-12'
                                                : 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-tr-none pl-12 shadow-2xl shadow-brand-primary/5'
                                                }`}>
                                                {t.text}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                                {isSubmitting && (
                                    <div className="flex justify-start">
                                        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex gap-2">
                                            <div className="w-2 h-2 bg-brand-primary/50 rounded-full animate-bounce" />
                                            <div className="w-2 h-2 bg-brand-primary/50 rounded-full animate-bounce delay-100" />
                                            <div className="w-2 h-2 bg-brand-primary/50 rounded-full animate-bounce delay-200" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* INPUT AREA */}
                            <div className="p-8 bg-[#0d0d0d] border-t border-white/5 z-30">
                                <form onSubmit={sendMessage} className="relative max-w-4xl mx-auto group">
                                    <Input
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Transmit architectural justification..."
                                        className="pr-20 py-6 pl-8 bg-white/5 border-white/10 rounded-[2rem] text-[11px] font-black italic tracking-wider focus:border-brand-primary/40 focus:bg-white/[0.08] transition-all"
                                        autoFocus
                                        disabled={isSubmitting}
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                        <button
                                            type="submit"
                                            disabled={!message.trim() || isSubmitting}
                                            className="w-12 h-12 rounded-2xl bg-brand-primary text-dark-bg flex items-center justify-center hover:scale-110 active:scale-95 disabled:opacity-30 disabled:grayscale transition-all shadow-xl shadow-brand-primary/20"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </div>
                                </form>
                                <div className="mt-4 flex justify-center gap-8 opacity-40">
                                    <div className="flex items-center gap-2 text-[9px] font-black text-dark-muted uppercase tracking-widest">
                                        <Terminal size={12} /> Press ENTER to transmit
                                    </div>
                                    <div className="flex items-center gap-2 text-[9px] font-black text-dark-muted uppercase tracking-widest">
                                        <ShieldCheck size={12} /> Encrypted Link
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 'result' && session && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-4xl mx-auto w-full pt-10"
                        >
                            <Card glass padding="p-16" className="border-brand-primary/30 relative overflow-hidden text-center">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px] -mr-40 -mt-40 animate-pulse-slow" />

                                <div className="w-28 h-28 bg-brand-primary/10 text-brand-primary rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border border-brand-primary/20 shadow-2xl shadow-brand-primary/10">
                                    <Award size={56} />
                                </div>
                                <Badge variant="primary">Performance Manifest</Badge>
                                <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase mt-4 mb-4">Simulation <span className="text-brand-primary">Terminal.</span></h2>
                                <p className="text-dark-muted text-lg mb-16 font-medium tracking-tight">AI analysis complete. Fetching performance vectors from neural archives.</p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-y border-white/5 mb-16 relative">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-center gap-2 text-[10px] font-black text-dark-muted uppercase tracking-[0.3em]">
                                            <Binary size={14} className="text-brand-primary" /> Technical
                                        </div>
                                        <p className="text-6xl font-black text-white italic tracking-tighter">{session.scores?.technical || 0}<span className="text-white/10">/10</span></p>
                                    </div>
                                    <div className="space-y-4 border-x border-white/5">
                                        <div className="flex items-center justify-center gap-2 text-[10px] font-black text-dark-muted uppercase tracking-[0.3em]">
                                            <MessageSquare size={14} className="text-brand-primary" /> Rhetoric
                                        </div>
                                        <p className="text-6xl font-black text-white italic tracking-tighter">{session.scores?.communication || 0}<span className="text-white/10">/10</span></p>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-center gap-2 text-[10px] font-black text-brand-primary uppercase tracking-[0.3em]">
                                            <Layers size={14} /> Aggregate
                                        </div>
                                        <p className="text-6xl font-black text-brand-primary italic tracking-tighter">{session.scores?.overall || 0}<span className="text-brand-primary/20">/10</span></p>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row gap-6 justify-center">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="px-12"
                                        onClick={() => setStep('setup')}
                                        icon={RefreshCw}
                                    >
                                        RE-INITIALIZE
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="lg"
                                        className="px-12"
                                        onClick={() => navigate('/career-center')}
                                        icon={ArrowRight}
                                    >
                                        CAREER HUB
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default InterviewSimulator;
