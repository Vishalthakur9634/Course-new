import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, BookOpen, Mail, Lock, UserPlus, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/auth/register', { name, email, password, role });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            if (data.user.role === 'instructor') {
                navigate('/instructor');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6 bg-orbit-bg overflow-hidden font-inter">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full cyber-grid opacity-[0.05] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-xl relative z-10"
            >
                <Card glass padding="p-8 md:p-12" className="border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                    <div className="text-center mb-10 space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 mb-2">
                            <UserPlus size={32} className="text-brand-primary" />
                        </div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter text-white">
                            Neural <span className="text-brand-primary">Registration</span>
                        </h2>
                        <p className="text-white/40 text-sm font-medium tracking-wide">
                            Join the next generation of digital pioneers.
                        </p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 text-xs font-bold uppercase tracking-widest text-center"
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Identity (Name)"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                icon={User}
                                placeholder="John Doe"
                                required
                            />
                            <Input
                                label="Neural Link (Email)"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={Mail}
                                placeholder="name@example.com"
                                required
                            />
                        </div>

                        <Input
                            label="Security Core (Password)"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            icon={Lock}
                            placeholder="••••••••"
                            required
                        />

                        {/* ROLE SELECTION */}
                        <div className="space-y-4">
                            <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] ml-1">Select Specialization</label>
                            <div className="grid grid-cols-2 gap-6">
                                <button
                                    type="button"
                                    onClick={() => setRole('student')}
                                    className={`relative p-6 rounded-2xl border transition-all overflow-hidden group ${role === 'student'
                                        ? 'border-brand-primary bg-brand-primary/10'
                                        : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
                                        }`}
                                >
                                    {role === 'student' && (
                                        <motion.div layoutId="role-active" className="absolute inset-0 bg-brand-primary/5 -z-0" />
                                    )}
                                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all ${role === 'student' ? 'bg-brand-primary/20 border-brand-primary/40 text-brand-primary' : 'bg-white/5 border-white/5 text-white/20 group-hover:text-white/40'}`}>
                                            <Zap size={24} />
                                        </div>
                                        <div>
                                            <h4 className={`text-sm font-black uppercase tracking-widest ${role === 'student' ? 'text-brand-primary' : 'text-white/60'}`}>Learner</h4>
                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-tighter mt-1 leading-none">Acquire Knowledge</p>
                                        </div>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setRole('instructor')}
                                    className={`relative p-6 rounded-2xl border transition-all overflow-hidden group ${role === 'instructor'
                                        ? 'border-brand-primary bg-brand-primary/10'
                                        : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
                                        }`}
                                >
                                    {role === 'instructor' && (
                                        <motion.div layoutId="role-active" className="absolute inset-0 bg-brand-primary/5 -z-0" />
                                    )}
                                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all ${role === 'instructor' ? 'bg-brand-primary/20 border-brand-primary/40 text-brand-primary' : 'bg-white/5 border-white/5 text-white/20 group-hover:text-white/40'}`}>
                                            <BookOpen size={24} />
                                        </div>
                                        <div>
                                            <h4 className={`text-sm font-black uppercase tracking-widest ${role === 'instructor' ? 'text-brand-primary' : 'text-white/60'}`}>Architect</h4>
                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-tighter mt-1 leading-none">Distribute Wisdom</p>
                                        </div>
                                    </div>
                                </button>
                            </div>

                            <AnimatePresence>
                                {role === 'instructor' && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-brand-primary/5 border border-brand-primary/10 p-3 rounded-xl flex items-start gap-3"
                                    >
                                        <ShieldCheck className="text-brand-primary flex-shrink-0 mt-0.5" size={14} />
                                        <p className="text-[10px] font-bold text-brand-primary/70 uppercase tracking-wider leading-normal">
                                            Instructor identities require administrative validation before course deployment capabilities are activated.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            loading={loading}
                            icon={ArrowRight}
                        >
                            Sync Neural Profile
                        </Button>
                    </form>

                    <div className="mt-12 pt-8 border-t border-white/5 text-center">
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                            Existing Entity? <Link to="/login" className="text-brand-primary hover:text-brand-primary/80 transition-colors ml-2 underline underline-offset-4 decoration-brand-primary/30">Activate Login</Link>
                        </p>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Register;
