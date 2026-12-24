import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu, Send, Sparkles, Brain, Zap, Shield, User,
    GraduationCap, Target, MessageSquare, Loader2,
    Database, Activity, ChevronRight, Minimize2, Maximize2, Layers
} from 'lucide-react';
import api from '../utils/api';

const NeuralTutor = () => {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isThinking, setIsThinking] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/content/tutor/history');
                if (res.data) {
                    const msgs = Array.isArray(res.data) ? res.data : (res.data.messages || []);
                    setMessages(msgs.map(m => ({ ...m, timestamp: new Date(m.timestamp) })));
                } else {
                    setMessages([{ role: 'ai', text: 'Professional greetings. I am your AI Mentor. How can I assist with your curriculum today?', timestamp: new Date() }]);
                }
            } catch (error) {
                console.error("Error fetching chat history:", error);
                setMessages([{ role: 'ai', text: 'Professional greetings. I am your AI Mentor. How can I assist with your curriculum today?', timestamp: new Date() }]);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userText = input;
        setInput('');
        setIsThinking(true);

        const optimisticMsg = { role: 'user', text: userText, timestamp: new Date() };
        setMessages(prev => [...prev, optimisticMsg]);

        try {
            const res = await api.post('/content/tutor/chat', { message: userText });
            if (res.data && res.data.aiMessage) {
                setMessages(prev => [...prev, { ...res.data.aiMessage, timestamp: new Date(res.data.aiMessage.timestamp) }]);
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { role: 'ai', text: 'Service interruption detected. Please attempt re-transmission.', timestamp: new Date() }]);
        } finally {
            setIsThinking(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-dark-bg">
            <div className="relative">
                <div className="w-20 h-20 border-2 border-brand-primary/20 rounded-full animate-ping" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="text-brand-primary animate-spin" size={32} />
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#050505] text-white relative font-inter">
            {/* Neural Pulse Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-primary/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
            </div>

            <div className="max-w-6xl mx-auto h-screen flex flex-col p-4 md:p-8 relative z-10 transition-all duration-500">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-white/5">
                    <div className="flex items-center gap-5">
                        <div className="p-3 bg-brand-primary/20 rounded-2xl border border-brand-primary/30 shadow-2xl shadow-brand-primary/10">
                            <Brain className="text-brand-primary animate-pulse" size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black uppercase tracking-tighter italic">
                                Neural <span className="text-brand-primary">Tutor</span> <span className="text-[10px] not-italic font-bold text-white/30 ml-2">v4.0.2</span>
                            </h1>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="flex items-center gap-2 text-[9px] font-black text-white/40 uppercase tracking-widest">
                                    <Activity size={10} className="text-green-500" /> System Optimized
                                </span>
                                <span className="w-1 h-1 rounded-full bg-white/20" />
                                <span className="flex items-center gap-2 text-[9px] font-black text-white/40 uppercase tracking-widest">
                                    <Database size={10} /> Context Loaded
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3 backdrop-blur-md">
                            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)] animate-pulse" />
                            <span className="text-[10px] font-black text-white/60 uppercase tracking-widest leading-none">AI Core Active</span>
                        </div>
                    </div>
                </header>

                <div className="flex-1 min-h-0 bg-white/[0.02] rounded-[2.5rem] border border-white/5 flex flex-col relative shadow-3xl overflow-hidden backdrop-blur-3xl mb-6">
                    {/* Glassy Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent pointer-events-none" />

                    <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar relative z-10">
                        <AnimatePresence>
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div className={`max-w-[85%] flex items-start gap-4 ${msg.role === 'ai' ? 'flex-row' : 'flex-row-reverse'}`}>
                                        <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center border transition-all shadow-2xl ${msg.role === 'ai'
                                            ? 'bg-black border-white/10 text-brand-primary'
                                            : 'bg-brand-primary border-brand-primary text-black'
                                            }`}>
                                            {msg.role === 'ai' ? <Sparkles size={20} /> : <User size={20} />}
                                        </div>
                                        <div className="space-y-2">
                                            <div className={`p-6 rounded-[2rem] text-sm font-medium leading-[1.7] shadow-2xl border backdrop-blur-md transition-all ${msg.role === 'ai'
                                                ? 'bg-white/[0.03] text-white/90 border-white/10 rounded-tl-none'
                                                : 'bg-brand-primary/10 text-brand-primary border-brand-primary/20 rounded-tr-none'
                                                }`}>
                                                {msg.text}
                                            </div>
                                            <div className={`text-[8px] font-black uppercase tracking-[0.2em] opacity-30 ${msg.role === 'ai' ? 'text-left pl-2' : 'text-right pr-2'}`}>
                                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {msg.role === 'ai' ? 'Neural Link' : 'Author'}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {isThinking && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex justify-start"
                            >
                                <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-full border border-white/5 backdrop-blur-md">
                                    <div className="flex gap-1.5">
                                        <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                                        <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                        <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Synthesizing Response...</span>
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-8 pb-10 bg-black/40 border-t border-white/5 relative z-20">
                        <form onSubmit={handleSend} className="relative group max-w-4xl mx-auto">
                            <input
                                type="text"
                                placeholder="Consult Neural Intelligence..."
                                className="w-full bg-[#0a0a0a] border border-white/10 rounded-[2rem] py-6 pl-10 pr-20 text-white text-base font-medium focus:border-brand-primary/50 outline-none transition-all shadow-2xl focus:shadow-brand-primary/5"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                            <button
                                type="submit"
                                disabled={isThinking}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-14 h-14 bg-brand-primary text-black rounded-[1.4rem] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-primary/20 disabled:opacity-50"
                            >
                                <Send size={24} />
                            </button>
                        </form>

                        <div className="flex justify-center gap-3 mt-8 overflow-x-auto pb-2 no-scrollbar">
                            {[
                                { label: 'Analyze Architecture', icon: <Layers size={10} /> },
                                { label: 'Optimize Algorithm', icon: <Zap size={10} /> },
                                { label: 'Compliance Audit', icon: <Shield size={10} /> }
                            ].map(tip => (
                                <button
                                    key={tip.label}
                                    onClick={() => setInput(tip.label)}
                                    className="whitespace-nowrap px-6 py-2.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-black text-white/50 hover:text-white hover:bg-brand-primary/10 hover:border-brand-primary/20 transition-all uppercase tracking-[0.2em] flex items-center gap-2"
                                >
                                    {tip.icon} {tip.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <footer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {[
                        { icon: <Target className="text-brand-primary" />, label: "Precision Rate", value: "99.98% Fidelity", color: "from-brand-primary/20 to-transparent" },
                        { icon: <Shield className="text-blue-400" />, label: "Quantum Security", value: "AES-512 Encrypted", color: "from-blue-400/10 to-transparent" },
                        { icon: <MessageSquare className="text-purple-400" />, label: "Response Flux", value: "Instantaneous", color: "from-purple-400/10 to-transparent" }
                    ].map((item, i) => (
                        <div key={i} className={`bg-white/[0.03] p-6 rounded-3xl border border-white/5 flex items-center gap-6 shadow-xl relative overflow-hidden group hover:border-white/10 transition-all`}>
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                            <div className="w-14 h-14 bg-black border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl relative z-10 transition-transform group-hover:scale-110">
                                {item.icon}
                            </div>
                            <div className="space-y-1 relative z-10">
                                <div className="text-[10px] uppercase font-black text-white/30 tracking-widest">{item.label}</div>
                                <div className="text-xs font-black text-white uppercase italic tracking-tighter">{item.value}</div>
                            </div>
                            <ChevronRight className="ml-auto text-white/10 group-hover:text-white/40 transition-colors" size={16} />
                        </div>
                    ))}
                </footer>
            </div>
        </div>
    );
};

export default NeuralTutor;
