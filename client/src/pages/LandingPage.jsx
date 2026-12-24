import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Play, BookOpen, Users, Award, CheckCircle,
    ArrowRight, Rocket, Zap, Shield, Globe,
    Cpu, Sparkles, Star, ChevronDown, GraduationCap, Briefcase, BarChart
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const LandingPage = () => {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const yTransform = useTransform(scrollY, [0, 400], [0, -50]);

    const features = [
        {
            icon: GraduationCap,
            title: "Expert Instruction",
            desc: "Learn from top industry professionals with proven track records in tech and design.",
            variant: "primary"
        },
        {
            icon: Briefcase,
            title: "Career Ready",
            desc: "Focus on real-world skills and projects that prepare you for the current job market.",
            variant: "secondary"
        },
        {
            icon: BarChart,
            title: "Track Progress",
            desc: "Advanced analytics to monitor your learning journey and skill acquisition.",
            variant: "ghost"
        }
    ];

    const stats = [
        { label: "Active Learners", value: "250K+" },
        { label: "Elite Courses", value: "1.2K+" },
        { label: "Certified Instructors", value: "450+" },
        { label: "Career Success", value: "98%" }
    ];

    return (
        <div className="min-h-screen bg-orbit-bg text-white overflow-x-hidden selection:bg-brand-primary selection:text-dark-bg font-inter">
            <Navbar />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-24 px-4 md:px-10 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] animate-float pointer-events-none" />
                <div className="fixed inset-0 cyber-grid opacity-[0.05] pointer-events-none z-0" />

                <motion.div
                    style={{ opacity, y: yTransform }}
                    className="max-w-6xl mx-auto w-full relative z-10"
                >
                    <div className="text-center space-y-8 md:space-y-12">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Badge variant="primary" size="lg" className="border-brand-primary/30">
                                <Award size={14} className="mr-2" />
                                Industry Leading Educational Platform
                            </Badge>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.9]"
                        >
                            Master the <br />
                            <span className="text-gradient">Future Skills</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-white/60 max-w-2xl mx-auto text-base md:text-xl font-medium leading-relaxed"
                        >
                            Elevate your professional journey with a curriculum built for the next generation of engineers and designers.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                        >
                            <Link to="/register">
                                <Button size="xl" icon={ArrowRight}>Get Started Now</Button>
                            </Link>
                            <Link to="/browse">
                                <Button variant="secondary" size="xl" icon={BookOpen}>Explore Courses</Button>
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
                >
                    <span className="text-[10px] font-bold uppercase tracking-[0.5em]">Scroll</span>
                    <ChevronDown size={20} />
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-24 md:py-40 px-6 bg-white/[0.01] border-y border-white/5 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4 max-w-2xl">
                            <Badge variant="ghost">Our Methodology</Badge>
                            <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter">
                                Professional <span className="text-brand-primary">Framework</span>
                            </h2>
                        </div>
                        <p className="text-white/40 max-w-sm text-sm md:text-base font-medium">
                            We don't just teach modules; we build professional mindsets through rigorous industry-aligned pathways.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, idx) => (
                            <Card key={idx} hover glass className="group">
                                <div className="p-2 w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-8 border border-brand-primary/20 group-hover:scale-110 transition-transform">
                                    <feature.icon className="text-brand-primary" size={28} />
                                </div>
                                <h4 className="text-2xl font-bold uppercase mb-4 tracking-tight">
                                    {feature.title}
                                </h4>
                                <p className="text-white/50 leading-relaxed text-sm font-medium">
                                    {feature.desc}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="space-y-2"
                            >
                                <div className="text-4xl md:text-7xl font-black text-white tracking-tighter flex items-center justify-center gap-1">
                                    {stat.value.replace('+', '')}
                                    {stat.value.includes('+') && <span className="text-brand-primary text-2xl md:text-4xl">+</span>}
                                </div>
                                <div className="text-[10px] md:text-xs font-bold text-white/30 uppercase tracking-[0.3em]">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 md:py-40 px-6">
                <Card glass className="max-w-6xl mx-auto p-12 md:p-32 text-center relative overflow-hidden border-brand-primary/20 shadow-2xl shadow-brand-primary/5">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px]" />
                    <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px]" />

                    <div className="relative z-10 space-y-12">
                        <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                            Ready to <br />
                            <span className="text-gradient">Ascend?</span>
                        </h2>
                        <p className="text-white/50 max-w-xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
                            Join over 250,000 professionals who are defining the future of technology one course at a time.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
                            <Link to="/register">
                                <Button size="xl" icon={Rocket}>Initialize Account</Button>
                            </Link>
                            <Link to="/browse">
                                <Button variant="outline" size="xl" icon={Globe}>Browse Galaxy</Button>
                            </Link>
                        </div>
                    </div>
                </Card>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 py-20 px-6 bg-black/40 backdrop-blur-md">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24 items-start">
                        <div className="space-y-6 col-span-1 md:col-span-2">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
                                    <GraduationCap size={24} className="text-dark-bg" />
                                </div>
                                <span className="text-2xl font-black uppercase tracking-tighter">
                                    NEURAL<span className="text-brand-primary">ACADEMY</span>
                                </span>
                            </div>
                            <p className="text-white/40 text-sm max-w-sm leading-relaxed">
                                The world's most advanced learning platform for high-performance software engineering and digital design.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <h5 className="text-xs font-black uppercase tracking-widest text-white/20">Resources</h5>
                            <div className="flex flex-col gap-4">
                                {['Courses', 'Alumni', 'Skill Paths', 'Projects'].map(item => (
                                    <Link key={item} to={`/${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-bold text-white/50 hover:text-brand-primary transition-colors uppercase tracking-wider">
                                        {item}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h5 className="text-xs font-black uppercase tracking-widest text-white/20">Company</h5>
                            <div className="flex flex-col gap-4">
                                {[
                                    { label: 'About', path: '/help' },
                                    { label: 'Pricing', path: '/subscriptions' },
                                    { label: 'Contact', path: '/contact' },
                                    { label: 'Legal', path: '/help' }
                                ].map(item => (
                                    <Link key={item.label} to={item.path} className="text-sm font-bold text-white/50 hover:text-brand-primary transition-colors uppercase tracking-wider">
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">
                            © 2026 NEURAL ACADEMY. ALL SYSTEMS OPERATIONAL.
                        </div>
                        <div className="flex gap-8">
                            <Star size={16} className="text-white/10 hover:text-brand-primary cursor-pointer transition-colors" />
                            <Globe size={16} className="text-white/10 hover:text-brand-primary cursor-pointer transition-colors" />
                            <Zap size={16} className="text-white/10 hover:text-brand-primary cursor-pointer transition-colors" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
