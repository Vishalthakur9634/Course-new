import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { getAssetUrl } from '../utils/urlUtils';
import VideoPlayer from '../components/VideoPlayer';
import CourseSidebar from '../components/CourseSidebar';
import VideoTabs from '../components/VideoTabs';
import Reviews from '../components/Reviews';
import PaymentModal from '../components/PaymentModal';
import {
    Menu, X, Lock, PlayCircle, ShieldCheck, Heart,
    Check, CheckCircle, Share2, Award, Users, BookOpen, Clock,
    Activity, ChevronRight, Zap, Play, Sparkles,
    Star, Globe, MessageSquare, FileText, Code, Download
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { motion, AnimatePresence } from 'framer-motion';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [activeVideo, setActiveVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [progressMap, setProgressMap] = useState({});
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
    const [videoTime, setVideoTime] = useState(0);

    const [hasAccess, setHasAccess] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [enrollmentType, setEnrollmentType] = useState('none'); // 'none', 'trial', 'full'

    // Explicit Access States
    const [isAdmin, setIsAdmin] = useState(false);
    const [isOwner, setIsOwner] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const userObj = JSON.parse(userStr);
            setCurrentUser(userObj);
            setIsAdmin(userObj.role === 'superadmin');
            checkWishlistStatus(userObj.id || userObj._id);
        }

        const params = new URLSearchParams(window.location.search);
        const refCode = params.get('ref');
        if (refCode) {
            localStorage.setItem('currentReferral', refCode);
        }

        fetchCourseData();

        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setSidebarOpen(true);
            } else {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [id]);

    const checkWishlistStatus = async (userId) => {
        try {
            const { data } = await api.get(`/users/${userId}/wishlist`);
            const inWishlist = data.some(c => c._id === id);
            setIsWishlisted(inWishlist);
        } catch (error) {
            console.error('Error checking wishlist:', error);
        }
    };

    const toggleWishlist = async () => {
        if (!currentUser) {
            alert('Please login to add to wishlist');
            return;
        }

        try {
            const userId = currentUser.id || currentUser._id;
            const { data } = await api.post(`/users/${userId}/wishlist/${id}`);
            setIsWishlisted(data.action === 'added');
        } catch (error) {
            console.error('Error toggling wishlist:', error);
        }
    };

    const fetchCourseData = async () => {
        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                navigate('/login');
                return;
            }
            const user = JSON.parse(userStr);
            const userId = user.id || user._id;

            const [courseRes, userRes] = await Promise.all([
                api.get(`/courses/${id}`),
                api.get(`/users/profile/${userId}`)
            ]);

            setCourse(courseRes.data);

            const enrollment = userRes.data.enrolledCourses?.find(e => {
                const courseId = e.courseId?._id || e.courseId;
                return courseId === id;
            });

            const enrolled = !!enrollment;
            const trial = enrollment?.type === 'trial';
            const owner = courseRes.data.instructorId?._id === userId || courseRes.data.instructorId === userId;
            const admin = user.role === 'superadmin';

            setIsEnrolled(enrolled && !trial);
            setIsOwner(owner);
            setIsAdmin(admin);

            if (admin || (enrolled && !trial) || owner) {
                setHasAccess(true);
                if (courseRes.data.videos.length > 0) {
                    setActiveVideo(courseRes.data.videos[0]);
                }
            } else if (trial) {
                setHasAccess(true);
                if (courseRes.data.videos.length > 0) {
                    setActiveVideo(courseRes.data.videos[0]);
                }
            } else {
                setHasAccess(false);
            }

            setEnrollmentType(trial ? 'trial' : enrolled ? 'full' : 'none');

            const progress = {};
            if (userRes.data.watchHistory) {
                userRes.data.watchHistory.forEach(h => {
                    if (h.videoId) progress[h.videoId._id || h.videoId] = h;
                });
            }
            setProgressMap(progress);

        } catch (error) {
            console.error('Error fetching course details', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!loading && !hasAccess && !isAdmin && !isOwner) {
            const timer = setTimeout(() => {
                setShowPaymentModal(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [loading, hasAccess, isAdmin, isOwner]);

    const handleVideoSelect = (video) => {
        if (!hasAccess) return;
        setActiveVideo(video);
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    const handleProgress = async (currentTime, duration) => {
        if (!activeVideo || !course || !hasAccess) return;

        const completed = (currentTime / duration) > 0.8;

        try {
            setVideoTime(currentTime);
            const userId = JSON.parse(localStorage.getItem('user')).id;
            await api.put(`/enrollment/${course._id}/progress`, {
                videoId: activeVideo._id,
                progress: currentTime,
                completed,
                timeSpent: 5
            });

            if (completed) {
                setProgressMap(prev => ({
                    ...prev,
                    [activeVideo._id]: { ...prev[activeVideo._id], completed: true }
                }));
            }
        } catch (error) {
            console.error('Error saving progress', error);
        }
    };

    const handlePurchaseSuccess = () => {
        setHasAccess(true);
        fetchCourseData();
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white space-y-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Analyzing Curriculum Matrix...</p>
        </div>
    );

    if (!course) return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-dark-bg text-white text-center px-6">
            <X size={48} className="text-red-500 mb-6" />
            <h1 className="text-3xl font-black uppercase tracking-tighter italic">Course Spectrum Lost</h1>
            <p className="text-dark-muted mt-4 font-bold uppercase text-xs tracking-widest">The requested domain could not be localized.</p>
            <Button className="mt-8" onClick={() => navigate('/browse')} icon={Zap}>Return to Catalog</Button>
        </div>
    );

    return (
        <div className="flex flex-col md:flex-row h-screen bg-dark-bg relative font-inter text-white overflow-hidden">
            <AnimatePresence>
                {showPaymentModal && (
                    <PaymentModal
                        course={course}
                        onClose={() => setShowPaymentModal(false)}
                        onSuccess={handlePurchaseSuccess}
                    />
                )}
            </AnimatePresence>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
                {/* VIDEO STAGE */}
                <div className="bg-black w-full relative flex-shrink-0 flex items-center justify-center py-0 md:py-8 h-[50vh] md:h-[60vh] border-b border-white/5">
                    <div className="w-full h-full max-w-[1200px] relative px-0 md:px-8">
                        {hasAccess ? (
                            activeVideo ? (
                                <div className="w-full h-full rounded-none md:rounded-[2rem] overflow-hidden border-0 md:border border-white/10 bg-black relative shadow-2xl">
                                    <VideoPlayer
                                        src={getAssetUrl(activeVideo.videoUrl)}
                                        poster={getAssetUrl(activeVideo.thumbnailUrl || course.thumbnail)}
                                        onProgress={handleProgress}
                                    />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center gap-6 h-full">
                                    <Sparkles size={48} className="text-brand-primary animate-pulse" />
                                    <div className="text-dark-muted font-black text-[10px] uppercase tracking-[0.4em] opacity-30">Select a syllabus module to begin intake</div>
                                    {enrollmentType === 'trial' && (
                                        <Button onClick={() => setShowPaymentModal(true)} icon={Zap}>Upgrade to Full Access</Button>
                                    )}
                                </div>
                            )
                        ) : (
                            <div className="absolute inset-0 bg-dark-bg flex flex-col items-center justify-center p-4 md:p-8 text-center">
                                <Card glass className="p-8 md:p-16 border-brand-primary/20 max-w-2xl w-full shadow-3xl space-y-8 relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                                    <div className="w-20 h-20 md:w-24 md:h-24 bg-brand-primary/10 rounded-[2rem] flex items-center justify-center text-brand-primary mx-auto border border-brand-primary/20 shadow-[0_0_50px_rgba(var(--brand-primary-rgb),0.2)]">
                                        <Lock size={40} className="md:w-12 md:h-12" />
                                    </div>
                                    <div className="space-y-3">
                                        <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">Access Restricted</h2>
                                        <p className="text-dark-muted text-[10px] md:text-xs font-black uppercase tracking-[0.3em] opacity-60">Full Spectrum Enrollment Required</p>
                                    </div>

                                    <div className="py-8 border-y border-white/5 space-y-2">
                                        <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.4em] opacity-40">Knowledge Investment</p>
                                        <p className="text-5xl md:text-7xl font-black text-white tracking-tighter italic">${course.price}</p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-4">
                                        <Button
                                            size="lg"
                                            className="flex-1 h-16 md:h-20"
                                            onClick={() => setShowPaymentModal(true)}
                                            icon={Zap}
                                        >
                                            {enrollmentType === 'trial' ? 'Upgrade Full Access' : course.price > 0 ? 'Initialize Access' : 'Enroll Free'}
                                        </Button>
                                        {course.price > 0 && (
                                            <button
                                                onClick={async () => {
                                                    try {
                                                        const user = JSON.parse(localStorage.getItem('user'));
                                                        await api.post('/enrollment/enroll', {
                                                            courseId: course._id,
                                                            type: 'trial'
                                                        });
                                                        handlePurchaseSuccess();
                                                    } catch (err) {
                                                        alert(err.response?.data?.message || 'Trial enrollment failed');
                                                    }
                                                }}
                                                className="flex-1 bg-white/5 hover:bg-white/10 text-white font-black py-4 md:py-0 rounded-2xl text-[10px] border border-white/5 uppercase tracking-[0.3em] transition-all"
                                            >
                                                Start Trial Sync
                                            </button>
                                        )}
                                        <button
                                            onClick={toggleWishlist}
                                            className={`px-8 py-5 rounded-2xl border transition-all flex items-center justify-center ${isWishlisted
                                                ? 'border-brand-primary bg-brand-primary/10 text-brand-primary shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.2)]'
                                                : 'border-white/10 hover:border-brand-primary/40 text-white bg-dark-bg'
                                                }`}
                                        >
                                            <Heart size={24} className={isWishlisted ? "fill-current" : ""} />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-center gap-8 pt-6">
                                        <div className="flex items-center gap-3 text-[9px] font-black text-dark-muted uppercase tracking-widest">
                                            <ShieldCheck size={16} className="text-green-500" /> Neural Secure
                                        </div>
                                        <div className="flex items-center gap-3 text-[9px] font-black text-dark-muted uppercase tracking-widest">
                                            <Award size={16} className="text-brand-primary" /> Verified Origin
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}
                    </div>
                </div>

                {/* BOTTOM CURRICULUM DATA */}
                <div className="flex-1 overflow-y-auto p-6 md:p-12 space-y-12 md:space-y-20 custom-scrollbar pb-32 md:pb-16">
                    <header className="flex flex-col xl:flex-row xl:items-start justify-between gap-10 pb-12 border-b border-white/5">
                        <div className="space-y-6 max-w-4xl">
                            <div className="flex flex-wrap items-center gap-4 md:gap-6">
                                <Badge variant="primary" size="md">{course.category || 'Strategic Track'}</Badge>
                                <div className="flex items-center gap-3 text-[10px] font-black text-dark-muted uppercase tracking-[0.2em] opacity-60">
                                    <Users size={16} className="text-brand-primary" /> {course.enrollmentCount || 0} Learners Synced
                                </div>
                                <div className="flex items-center gap-3 text-[10px] font-black text-dark-muted uppercase tracking-[0.2em] opacity-60">
                                    <Star size={16} className="text-yellow-500 fill-current" /> {course.rating || 4.9} Quality
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">{course.title}</h1>
                            <p className="text-dark-muted text-sm md:text-lg font-medium leading-relaxed opacity-70 max-w-3xl">{course.description}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <button
                                onClick={() => {
                                    const shareId = currentUser?.referralCode || currentUser?.id || currentUser?._id;
                                    const shareLink = `${window.location.origin}/course/${course._id}${shareId ? `?ref=${shareId}` : ''}`;
                                    navigator.clipboard.writeText(shareLink);
                                    toast.success('Signal shared successfully');
                                }}
                                className="w-full sm:w-auto p-5 rounded-3xl bg-white/5 border border-white/5 text-dark-muted hover:text-brand-primary hover:border-brand-primary/40 transition-all shadow-xl"
                            >
                                <Share2 size={24} />
                            </button>

                            {(!isEnrolled || enrollmentType === 'trial') && !isAdmin && !isOwner && (
                                <button
                                    onClick={() => setShowPaymentModal(true)}
                                    className="w-full sm:w-[300px] h-20 bg-brand-primary text-dark-bg rounded-3xl font-black text-xs uppercase tracking-[0.3em] hover:scale-[1.02] transition-all shadow-[0_0_50px_rgba(var(--brand-primary-rgb),0.3)] flex items-center justify-center gap-4 group"
                                >
                                    <span>{course.price > 0 ? (enrollmentType === 'trial' ? 'Upgrade Protocol' : 'Initial Access') : 'Join Free'}</span>
                                    <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            )}
                        </div>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20">
                        <div className="lg:col-span-8 space-y-16">
                            {hasAccess && activeVideo && (
                                <VideoTabs
                                    video={activeVideo}
                                    course={course}
                                    currentTime={videoTime}
                                />
                            )}

                            <Card glass className="p-8 md:p-12 border-white/5 shadow-2xl space-y-10 group" hover={false}>
                                <div className="flex items-center gap-5">
                                    <div className="p-3 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 text-brand-primary">
                                        <Activity size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-xl md:text-3xl font-black uppercase italic tracking-tighter">Sync Progress</h3>
                                        <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.3em] opacity-40">Knowledge Retention Analysis</p>
                                    </div>
                                </div>
                                <div className="space-y-8">
                                    <div className="flex justify-between items-end">
                                        <div className="space-y-1">
                                            <p className="text-sm font-black text-white/40 uppercase tracking-widest">{Object.values(progressMap).filter(p => p.completed).length}/{course.videos.length} Modules</p>
                                        </div>
                                        <span className="text-4xl md:text-6xl font-black text-brand-primary tracking-tighter italic">
                                            {Math.round((Object.values(progressMap).filter(p => p.completed).length / (course.videos.length || 1)) * 100)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden p-1 border border-white/5 shadow-inner">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(Object.values(progressMap).filter(p => p.completed).length / (course.videos.length || 1)) * 100}%` }}
                                            className="bg-brand-primary h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.5)]"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/5">
                                        {[
                                            { label: 'Time Spent', val: '12.4h', icon: Clock },
                                            { label: 'Validation', val: 'Verified', icon: ShieldCheck },
                                            { label: 'Standard', val: 'Global', icon: Globe },
                                            { label: 'Status', val: hasAccess ? 'Active' : 'Locked', icon: hasAccess ? Zap : Lock },
                                        ].map((stat, i) => (
                                            <div key={i} className="space-y-2">
                                                <div className="flex items-center gap-2 text-white/20">
                                                    <stat.icon size={14} />
                                                    <span className="text-[9px] font-black uppercase tracking-widest">{stat.label}</span>
                                                </div>
                                                <p className="text-sm font-bold uppercase">{stat.val}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Card>

                            <Reviews courseId={id} />
                        </div>

                        <aside className="lg:col-span-4 space-y-12">
                            {/* Instructor Card */}
                            <Card padding="p-8" className="border-white/5 bg-white/[0.01]" hover={false}>
                                <div className="space-y-8">
                                    <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.4em]">Primary Architect</h3>
                                    <div className="flex items-center gap-6">
                                        <div className="w-20 h-20 rounded-[2rem] overflow-hidden border-2 border-brand-primary/20 p-1">
                                            <div className="w-full h-full rounded-[1.8rem] overflow-hidden bg-dark-layer2 flex items-center justify-center font-black text-brand-primary text-3xl">
                                                {course.instructorId?.name?.charAt(0) || 'I'}
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <h4 className="text-xl font-black uppercase italic tracking-tighter">{course.instructorId?.name || 'Architect Primus'}</h4>
                                            <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Master Educator</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-dark-muted font-medium leading-relaxed opacity-60">Verified instructor with expertise in domain-specific synthesis and strategic cognitive deployment.</p>
                                    <Button variant="secondary" className="w-full" size="sm" icon={MessageSquare}>Initiate Comm-Link</Button>
                                </div>
                            </Card>

                            <Card padding="p-8" className="border-white/5 bg-white/[0.01]" hover={false}>
                                <div className="space-y-8">
                                    <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.4em]">Domain Resources</h3>
                                    <div className="space-y-4">
                                        {[
                                            { icon: BookOpen, label: 'Documentation index' },
                                            { icon: FileText, label: 'Technical Specifications' },
                                            { icon: Code, label: 'Logic Snippets' },
                                            { icon: Download, label: 'Raw Asset Bundle' },
                                        ].map((res, i) => (
                                            <button key={i} className="w-full p-5 flex items-center justify-between rounded-2xl bg-white/5 border border-white/5 hover:bg-brand-primary/10 hover:border-brand-primary/20 transition-all group">
                                                <div className="flex items-center gap-4">
                                                    <res.icon size={20} className="text-brand-primary group-hover:scale-110 transition-transform" />
                                                    <span className="text-[11px] font-black uppercase tracking-widest text-white/50 group-hover:text-white">{res.label}</span>
                                                </div>
                                                <ChevronRight size={16} className="text-white/10 group-hover:text-white" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </Card>
                        </aside>
                    </div>
                </div>
            </div>

            {/* SYLLABUS MATRIX SIDEBAR */}
            <div
                className={`fixed inset-y-0 right-0 z-[60] bg-dark-bg border-l border-white/10 flex flex-col shadow-[20px_0_100px_rgba(0,0,0,0.9)] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] pt-20 md:pt-0 ${sidebarOpen ? 'translate-x-0 w-full md:w-[450px]' : 'translate-x-full w-full md:w-[450px]'}`}
            >
                <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/[0.02] backdrop-blur-xl">
                    <div className="space-y-1">
                        <h3 className="text-sm font-black text-white uppercase tracking-[0.5em]">Syllabus <span className="text-brand-primary">Matrix</span></h3>
                        <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.2em] opacity-40">{course.videos.length} Cognitive Modules</p>
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="p-4 bg-white/5 hover:bg-white/10 rounded-[1.5rem] text-dark-muted hover:text-white transition-all">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar md:pb-10">
                    <div className="space-y-1">
                        {course.videos.map((video, index) => (
                            <div
                                key={video._id}
                                onClick={() => handleVideoSelect(video)}
                                className={`px-10 py-10 border-b border-white/5 cursor-pointer transition-all flex gap-8 relative group ${activeVideo?._id === video._id ? 'bg-brand-primary/[0.03]' : 'hover:bg-white/[0.02]'
                                    } ${!hasAccess ? 'opacity-40 grayscale cursor-not-allowed' : ''}`}
                            >
                                {activeVideo?._id === video._id && (
                                    <motion.div
                                        layoutId="active-indicator"
                                        className="absolute left-0 top-0 w-1.5 h-full bg-brand-primary shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.8)]"
                                    />
                                )}
                                <div className="flex-shrink-0 pt-1">
                                    {hasAccess ? (
                                        progressMap[video._id]?.completed ? (
                                            <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center border border-green-500/20 text-green-500">
                                                <CheckCircle size={24} strokeWidth={3} />
                                            </div>
                                        ) : (
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500 ${activeVideo?._id === video._id ? 'bg-brand-primary border-brand-primary text-dark-bg shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.4)]' : 'bg-white/5 border-white/10 text-dark-muted group-hover:border-brand-primary group-hover:text-brand-primary'}`}>
                                                <Play size={20} fill={activeVideo?._id === video._id ? "currentColor" : "none"} strokeWidth={3} />
                                            </div>
                                        )
                                    ) : (
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setShowPaymentModal(true);
                                            }}
                                            className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 opacity-40 hover:opacity-100 hover:border-brand-primary transition-all group/lock"
                                        >
                                            <Lock size={20} className="text-dark-muted group-hover/lock:text-brand-primary" />
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0 flex-1 space-y-3">
                                    <h4 className={`text-base md:text-lg font-black uppercase tracking-tight leading-tight transition-all duration-300 ${activeVideo?._id === video._id ? 'text-brand-primary' : 'text-white/60 group-hover:text-white'}`}>
                                        <span className="opacity-20 mr-3 font-mono">{(index + 1).toString().padStart(2, '0')}</span>
                                        {video.title}
                                    </h4>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4 text-[10px] font-black text-dark-muted uppercase tracking-[0.2em] opacity-50">
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} className="text-brand-primary" /> {video.duration || '12:00'}
                                            </div>
                                            <div className="w-1 h-1 bg-white/10 rounded-full" />
                                            <span>Module Delta</span>
                                        </div>
                                        {progressMap[video._id]?.completed && (
                                            <Badge variant="ghost" className="bg-green-500/10 text-green-500 border-green-500/20">Synced</Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-10 border-t border-white/5 bg-white/[0.01]">
                    <Button
                        variant="secondary"
                        size="lg"
                        className="w-full text-xs"
                        icon={BookOpen}
                        onClick={() => navigate('/my-learning')}
                    >
                        Sector Overview
                    </Button>
                </div>
            </div>

            {/* SIDEBAR TOGGLE (Overlay-style for mobile) */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`fixed bottom-8 right-8 z-[100] w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-3xl ${sidebarOpen ? 'bg-red-500 text-white' : 'bg-brand-primary text-dark-bg'}`}
            >
                {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* DESKTOP SIDEBAR OVERLAY/BG */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[50]"
                    />
                )}
            </AnimatePresence>

            {/* FIXED BOTTOM PURCHASE BAR FOR MOBILE */}
            {!isEnrolled && !isAdmin && !isOwner && !loading && (
                <div className="fixed bottom-0 left-0 right-0 z-[100] bg-dark-layer1 border-t border-brand-primary/20 p-6 md:hidden animate-slide-up shadow-[0_-20px_60px_rgba(0,0,0,0.8)] flex items-center justify-between gap-6">
                    <div className="space-y-1">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Initialization</span>
                        <p className="text-3xl font-black text-white italic tracking-tighter">${course?.price || '0'}</p>
                    </div>
                    <Button
                        className="flex-1 h-16 shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.3)]"
                        onClick={() => setShowPaymentModal(true)}
                        icon={Zap}
                    >
                        Access Core
                    </Button>
                </div>
            )}
        </div>
    );
};

export default CourseDetail;
