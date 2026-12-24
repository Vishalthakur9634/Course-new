import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { getAssetUrl } from '../utils/urlUtils';
import {
    PlayCircle, Search, Clock, Zap, Award, BookOpen, CheckCircle,
    Flame, Share2, Users, MessageSquare, TrendingUp, Globe, Plus,
    Heart, Star, ArrowRight, Cpu, Sparkles, GraduationCap, Activity,
    Target, Trophy, Rocket, ShoppingCart, Layout, Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import DailyQuests from '../components/dashboard/DailyQuests';
import SkillRadar from '../components/dashboard/SkillRadar';
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap';
import PaymentModal from '../components/PaymentModal';
import { useToast } from '../context/ToastContext';

const Dashboard = () => {
    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [socialPulse, setSocialPulse] = useState([]);
    const [gamification, setGamification] = useState(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const { addToast } = useToast();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const userObj = JSON.parse(localStorage.getItem('user'));
            const userId = userObj.id || userObj._id;
            const [coursesRes, userRes, enrollmentsRes, communityRes, gamificationRes] = await Promise.all([
                api.get('/courses'),
                api.get(`/users/profile/${userId}`),
                api.get('/enrollment/my-courses'),
                api.get('/community/posts?limit=5'),
                api.get('/gamification/xp')
            ]);
            setCourses(coursesRes.data);
            setUser(userRes.data);
            setEnrollments(enrollmentsRes.data || []);
            setSocialPulse(communityRes.data.posts || []);
            setGamification(gamificationRes.data);
        } catch (error) {
            console.error('Failed to fetch data', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
            </div>
        </div>
    );

    const totalTimeSpentSeconds = enrollments.reduce((acc, curr) => acc + (curr.totalTimeSpent || 0), 0);
    const totalHours = Math.round(totalTimeSpentSeconds / 3600);
    const completedCourses = enrollments.filter(e => e.progress === 100).length;

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ['All', ...new Set(courses.map(c =>
        c.category.trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
    ))];

    const recentEnrollments = enrollments
        .filter(e => e.courseId && e.progress < 100)
        .sort((a, b) => new Date(b.lastAccessedAt) - new Date(a.lastAccessedAt))
        .slice(0, 3);

    return (
        <div className="w-full max-w-[1600px] mx-auto pb-32 font-inter text-white">
            <AnimatePresence>
                {showPaymentModal && selectedCourse && (
                    <PaymentModal
                        course={selectedCourse}
                        onClose={() => setShowPaymentModal(false)}
                        onSuccess={() => {
                            addToast('Access Protocol Established', 'success');
                            fetchData();
                        }}
                    />
                )}
            </AnimatePresence>

            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12">
                {/* Main Content Column */}
                <div className="flex-1 space-y-12 min-w-0">

                    {/* HERO SECTION */}
                    <Card glass padding="p-8 md:p-12" className="border-brand-primary/10 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-[100px] -mr-32 -mt-32" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                            <div className="space-y-8 flex-1 text-center lg:text-left">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-center lg:justify-start gap-3">
                                        <Badge variant="primary" size="md">
                                            <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-pulse mr-2" />
                                            Active Session
                                        </Badge>
                                        <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Unit-01 Operational</div>
                                    </div>
                                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
                                        Welcome, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>
                                    </h1>
                                    <p className="text-white/40 font-medium text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                                        Ready to resume your technological advancement? All neural systems are synchronized for optimized learning.
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                    <Link to="/my-learning">
                                        <Button className="w-full sm:w-auto" size="lg" icon={PlayCircle}>Resume Mission</Button>
                                    </Link>
                                    <Link to="/browse">
                                        <Button className="w-full sm:w-auto" variant="secondary" size="lg" icon={Layout}>Browse Catalog</Button>
                                    </Link>
                                </div>
                            </div>

                            {/* Stats Hub */}
                            <div className="w-full lg:w-96 space-y-4">
                                <Card glass className="border-brand-primary/20 bg-brand-primary/5">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                                        <div className="flex items-center gap-2">
                                            <Trophy size={16} className="text-brand-primary" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Current Rank</span>
                                        </div>
                                        <span className="text-2xl font-black italic italic">LVL {Math.floor((user?.gamification?.xp || 0) / 1000) + 1}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-tighter text-white/30">Achieved</p>
                                            <p className="text-3xl font-black text-white">{completedCourses}</p>
                                            <p className="text-[10px] font-bold text-brand-primary uppercase">Courses</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-tighter text-white/30">Accumulated</p>
                                            <p className="text-3xl font-black text-white">{totalHours}</p>
                                            <p className="text-[10px] font-bold text-brand-primary uppercase">Learning Hours</p>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </Card>

                    {/* ACTIVE MISSIONS */}
                    {recentEnrollments.length > 0 && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
                                    <Activity className="text-brand-primary" size={24} /> Active Tracking
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {recentEnrollments.map((enrollment) => (
                                    <Link key={enrollment._id} to={`/course/${enrollment.courseId._id}`}>
                                        <Card hover padding="p-4" className="flex flex-col gap-4 h-full relative group">
                                            <div className="aspect-[2/1] rounded-xl overflow-hidden bg-black relative">
                                                <img
                                                    src={getAssetUrl(enrollment.courseId.thumbnail)}
                                                    alt=""
                                                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                                                    <Badge variant="primary" size="sm">{enrollment.progress}% Complete</Badge>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">{enrollment.courseId.category}</div>
                                                <h3 className="font-black text-white uppercase tracking-tight leading-tight line-clamp-1 group-hover:text-brand-primary transition-colors">
                                                    {enrollment.courseId.title}
                                                </h3>
                                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-4">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${enrollment.progress}%` }}
                                                        className="h-full bg-brand-primary"
                                                    />
                                                </div>
                                            </div>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ANALYTICS SUITE */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Card glass padding="p-0" className="overflow-hidden">
                            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                                    <Target size={14} className="text-brand-primary" /> Daily Quests
                                </h3>
                            </div>
                            <div className="p-4">
                                <DailyQuests missions={gamification?.missions} />
                            </div>
                        </Card>
                        <Card glass padding="p-0" className="overflow-hidden">
                            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                                    <Cpu size={14} className="text-brand-primary" /> Neural Map
                                </h3>
                            </div>
                            <div className="p-4">
                                <SkillRadar courses={courses} enrollments={enrollments} />
                            </div>
                        </Card>
                        <Card glass padding="p-0" className="overflow-hidden">
                            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                                    <Flame size={14} className="text-brand-primary" /> Consistency
                                </h3>
                            </div>
                            <div className="p-4">
                                <ActivityHeatmap />
                            </div>
                        </Card>
                    </div>

                    {/* EXPLORATION FEED */}
                    <div className="space-y-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <Globe className="text-brand-primary" size={24} /> Knowledge Hub
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${selectedCategory === cat
                                            ? 'bg-brand-primary border-brand-primary text-black'
                                            : 'bg-white/5 border-white/5 text-white/40 hover:text-white hover:border-white/20'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {filteredCourses.slice(0, 6).map((course) => (
                                <Link key={course._id} to={`/course/${course._id}`}>
                                    <Card hover padding="p-0" className="flex flex-col h-full group overflow-hidden">
                                        <div className="aspect-video bg-black relative">
                                            <img
                                                src={getAssetUrl(course.thumbnail)}
                                                alt=""
                                                className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                            />
                                            <div className="absolute top-4 right-4">
                                                <Badge variant="ghost" size="sm" className="bg-black/80 border-white/10 backdrop-blur-md">{course.category}</Badge>
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-1 flex-col justify-between space-y-6">
                                            <h3 className="text-xl font-black uppercase tracking-tight text-white line-clamp-2 group-hover:text-brand-primary transition-colors">
                                                {course.title}
                                            </h3>
                                            <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                                <div className="flex flex-col">
                                                    <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Access Fee</span>
                                                    <span className="text-2xl font-black italic text-brand-primary">${course.price}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-500">
                                                    <Star size={14} fill="currentColor" />
                                                    <span className="text-xs font-black">4.9</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>

                        <div className="text-center pt-8">
                            <Link to="/browse">
                                <Button variant="outline" size="lg" icon={Plus}>View Entire Catalog</Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* SIDEBAR */}
                <div className="w-full xl:w-96 space-y-8 flex-shrink-0">

                    {/* SOCIAL PULSE */}
                    <Card glass padding="p-0" className="overflow-hidden border-white/10">
                        <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                            <h3 className="text-sm font-black uppercase tracking-tighter text-white">Neural <span className="text-brand-primary">Connect</span></h3>
                            <Link to="/community">
                                <Button variant="ghost" size="sm">Hub</Button>
                            </Link>
                        </div>
                        <div className="p-6 space-y-6">
                            {socialPulse.length > 0 ? socialPulse.map((post, idx) => (
                                <div key={idx} className="group cursor-pointer">
                                    <div className="flex items-start gap-4 mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary font-black">
                                            {post.author?.name?.charAt(0)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-black text-white uppercase line-clamp-1">{post.author?.name}</p>
                                            <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-0.5">Active</p>
                                        </div>
                                    </div>
                                    <p className="text-xs font-medium text-white/40 line-clamp-2 leading-relaxed mb-4 group-hover:text-white/60 transition-colors">
                                        {post.content}
                                    </p>
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-1.5 text-[10px] font-black text-white/20 uppercase hover:text-red-400 transition-colors">
                                            <Heart size={12} /> {post.likes?.length || 0}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[10px] font-black text-white/20 uppercase hover:text-brand-primary transition-colors">
                                            <MessageSquare size={12} /> {post.comments?.length || 0}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-12 opacity-20">
                                    <Users size={48} className="mx-auto mb-4" />
                                    <p className="text-[10px] font-black uppercase tracking-widest">Awaiting Signals</p>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* AI ASSISTANT CTA */}
                    <Link to="/intelligent-tutor" className="block group">
                        <Card glass padding="p-8" className="bg-brand-primary border-none shadow-[0_20px_40px_rgba(255,161,22,0.15)] relative overflow-hidden text-center">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10 space-y-6">
                                <div className="w-20 h-20 bg-black rounded-[32px] mx-auto flex items-center justify-center text-brand-primary shadow-2xl group-hover:scale-110 transition-transform duration-500">
                                    <Sparkles size={40} />
                                </div>
                                <div className="space-y-2 text-black">
                                    <h3 className="text-2xl font-black uppercase italic tracking-tight">Neural Tutor</h3>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Supercharge your synthesis</p>
                                </div>
                                <Button size="lg" className="bg-black text-brand-primary border-none w-full" icon={Command}>Initiate Matrix</Button>
                            </div>
                        </Card>
                    </Link>

                    {/* QUICK SEARCH */}
                    <Card glass className="border-white/5 space-y-6">
                        <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] text-center">System Search</h3>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Locate Knowledge..."
                                className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm font-bold placeholder:text-white/10 outline-none focus:border-brand-primary/40 transition-all"
                            />
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
