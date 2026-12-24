import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            if (data.user.role === 'superadmin') {
                navigate('/admin');
            } else if (data.user.role === 'instructor') {
                navigate('/instructor');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6 bg-orbit-bg overflow-hidden font-inter">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full cyber-grid opacity-[0.05] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative z-10"
            >
                <Card glass padding="p-8 md:p-10" className="border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                    <div className="text-center mb-10 space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 mb-2">
                            <ShieldCheck size={32} className="text-brand-primary" />
                        </div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter text-white">
                            Initialize <span className="text-brand-primary">Session</span>
                        </h2>
                        <p className="text-white/40 text-sm font-medium tracking-wide">
                            Enter your credentials to access the platform.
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

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Neural ID (Email)"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            icon={Mail}
                            placeholder="name@example.com"
                            required
                        />
                        <Input
                            label="Access Core (Password)"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            icon={Lock}
                            placeholder="••••••••"
                            required
                        />

                        <div className="flex items-center justify-end">
                            <Link to="/contact" size="sm" className="text-[10px] font-bold text-brand-primary uppercase tracking-widest hover:underline opacity-60 hover:opacity-100 transition-opacity">
                                Recovery Key?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            loading={loading}
                            icon={ArrowRight}
                        >
                            Establish Link
                        </Button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-white/5 text-center">
                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                            New Recruit? <Link to="/register" className="text-brand-primary hover:text-brand-primary/80 transition-colors ml-2 underline underline-offset-4 decoration-brand-primary/30">Create Neural Profile</Link>
                        </p>
                    </div>
                </Card>

                {/* System Status footer */}
                <div className="mt-8 flex items-center justify-center gap-6 opacity-30">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[9px] font-black uppercase tracking-widest">Auth Server Alpha</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[9px] font-black uppercase tracking-widest">SSL Encrypted</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
