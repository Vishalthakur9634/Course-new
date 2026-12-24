import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { getAssetUrl } from '../../utils/urlUtils';
import {
    Search, Filter, Heart, Users, DollarSign, Star, Share2,
    Zap, ChevronDown, Check, X, SlidersHorizontal, ShoppingCart,
    ArrowRight, LayoutGrid, List, Layers, Target, ShieldCheck
} from 'lucide-react';
import PaymentModal from '../../components/PaymentModal';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { motion, AnimatePresence } from 'framer-motion';

const CourseBrowse = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Data State
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [wishlist, setWishlist] = useState([]);

    // Options State
    const [categories, setCategories] = useState([]);

    // Filters State (Synced with URL)
    const initialFilters = {
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || 'All',
        level: searchParams.get('level') || 'all',
        minPrice: searchParams.get('minPrice') || 0,
        maxPrice: searchParams.get('maxPrice') || 1000,
        rating: searchParams.get('rating') || 0,
        sort: searchParams.get('sort') || 'newest'
    };

    const [filters, setFilters] = useState(initialFilters);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Sync state when URL changes
    useEffect(() => {
        setFilters({
            search: searchParams.get('search') || '',
            category: searchParams.get('category') || 'All',
            level: searchParams.get('level') || 'all',
            minPrice: searchParams.get('minPrice') || 0,
            maxPrice: searchParams.get('maxPrice') || 1000,
            rating: searchParams.get('rating') || 0,
            sort: searchParams.get('sort') || 'newest'
        });
    }, [searchParams]);

    useEffect(() => {
        fetchCourses();
        fetchWishlist();
    }, [searchParams]);

    const updateFilter = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);

        // Update URL
        const params = new URLSearchParams();
        if (newFilters.search) params.set('search', newFilters.search);
        if (newFilters.category !== 'All') params.set('category', newFilters.category);
        if (newFilters.level !== 'all') params.set('level', newFilters.level);
        if (newFilters.minPrice > 0) params.set('minPrice', newFilters.minPrice);
        if (newFilters.maxPrice < 1000) params.set('maxPrice', newFilters.maxPrice);
        if (newFilters.rating > 0) params.set('rating', newFilters.rating);
        if (newFilters.sort !== 'newest') params.set('sort', newFilters.sort);

        setSearchParams(params);
    };

    const clearFilters = () => {
        setSearchParams({});
        setFilters({
            search: '', category: 'All', level: 'all',
            minPrice: 0, maxPrice: 1000, rating: 0, sort: 'newest'
        });
    };

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(searchParams).toString();
            const { data } = await api.get(`/courses?${query}`);
            const published = data.filter(c => c.isPublished);
            setCourses(published);
            const allCats = ['All', ...new Set(published.map(c => c.category).filter(Boolean))];
            setCategories(allCats);
        } catch (error) {
            console.error('Error fetching courses:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchWishlist = async () => {
        try {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                const user = JSON.parse(userStr);
                const userId = user.id || user._id;
                const { data } = await api.get(`/users/${userId}/wishlist`);
                setWishlist(data.map(c => c._id));
            }
        } catch (error) {
            console.error('Error fetching wishlist:', error);
        }
    };

    const toggleWishlist = async (e, courseId) => {
        // ... previous toggleWishlist implementation ...
    };

    const handleShare = (e, course) => {
        e.preventDefault();
        e.stopPropagation();

        const userStr = localStorage.getItem('user');
        const user = userStr ? JSON.parse(userStr) : null;
        const refCode = user?.referralCode || '';

        const baseUrl = window.location.origin;
        const shareUrl = `${baseUrl}/course/${course._id}${refCode ? `?ref=${refCode}` : ''}`;

        navigator.clipboard.writeText(shareUrl);
        addToast('Referral Link Copied to Clipboard', 'success');
    };

    return (
        <div className="w-full max-w-[1600px] mx-auto pb-32 pt-10 font-inter text-white">
            <AnimatePresence>
                {showPaymentModal && selectedCourse && (
                    <PaymentModal
                        course={selectedCourse}
                        onClose={() => setShowPaymentModal(false)}
                        onSuccess={() => {
                            addToast('Access Protocol Established', 'success');
                            fetchCourses();
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Header Area */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-12 mb-16 px-4 md:px-0">
                <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3">
                        <Badge variant="primary" size="md">Global Directory</Badge>
                        <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">Sector Grid Synchronized</div>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                        Explore <span className="text-gradient">Universe</span>
                    </h1>
                    <p className="text-white/40 font-medium text-lg leading-relaxed">
                        Scanning <span className="text-white">{courses.length} educational signals</span> across the global matrix. Select your coordinates to begin synthesis.
                    </p>
                </div>

                <div className="w-full xl:w-auto flex flex-col sm:flex-row gap-6">
                    <div className="relative w-full sm:w-[450px]">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-primary/50" size={20} />
                        <input
                            type="text"
                            placeholder="SEARCH FREQUENCIES..."
                            value={filters.search}
                            onChange={(e) => updateFilter('search', e.target.value)}
                            className="w-full bg-white/[0.03] border border-white/5 rounded-[2rem] py-5 pl-14 pr-6 text-[10px] font-black text-white uppercase tracking-[0.2em] focus:border-brand-primary/40 focus:outline-none transition-all placeholder:text-white/10"
                        />
                    </div>
                    <Button
                        onClick={() => setShowMobileFilters(true)}
                        className="xl:hidden"
                        variant="secondary"
                        icon={SlidersHorizontal}
                    >
                        Override Filters
                    </Button>
                </div>
            </div>

            <div className="flex gap-12 items-start px-4 md:px-0">
                {/* SIDEBAR FILTERS (Desktop) */}
                <aside className="hidden xl:flex flex-col gap-10 w-80 sticky top-24 h-[calc(100vh-140px)] pr-4 custom-scrollbar">

                    {/* Categories Sectors */}
                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] flex items-center gap-2">
                            <Layers size={14} className="text-brand-primary" /> Sector Segments
                        </h3>
                        <div className="flex flex-col gap-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => updateFilter('category', cat)}
                                    className={`relative text-left px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all flex justify-between items-center group overflow-hidden ${filters.category === cat
                                        ? 'bg-brand-primary text-black'
                                        : 'bg-white/[0.02] border border-white/5 text-white/40 hover:text-white hover:bg-white/[0.05]'}`}
                                >
                                    {cat}
                                    {filters.category === cat ? <Check size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-brand-primary/40 transition-colors" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Price Range Matrix */}
                    <Card glass className="space-y-6 border-white/5 bg-white/[0.02]">
                        <div className="flex justify-between items-center">
                            <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Credit Range</h3>
                            <Badge variant="ghost" size="sm" className="bg-white/5">$0 - ${filters.maxPrice}</Badge>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            step="10"
                            value={filters.maxPrice}
                            onChange={(e) => updateFilter('maxPrice', parseInt(e.target.value))}
                            className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-brand-primary"
                        />
                        <div className="flex justify-between text-[9px] font-black text-white/20 uppercase">
                            <span>Entry</span>
                            <span>Enterprise</span>
                        </div>
                    </Card>

                    {/* Rating Quality */}
                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] flex items-center gap-2">
                            <Target size={14} className="text-brand-primary" /> Signal Quality
                        </h3>
                        <div className="space-y-3">
                            {[4.5, 4.0, 3.5, 3.0].map(stars => (
                                <button
                                    key={stars}
                                    onClick={() => updateFilter('rating', stars === filters.rating ? 0 : stars)}
                                    className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border transition-all overflow-hidden relative group ${filters.rating === stars
                                        ? 'border-brand-primary/50 bg-brand-primary/10 text-brand-primary'
                                        : 'border-white/5 bg-white/[0.02] text-white/40 hover:border-white/20 hover:text-white'}`}
                                >
                                    <div className="flex items-center gap-2 relative z-10">
                                        <div className="flex text-yellow-500/50 group-hover:text-yellow-500">
                                            <Star size={14} fill={filters.rating === stars ? "currentColor" : "none"} />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">{stars}+ Rating</span>
                                    </div>
                                    <div className={`w-2 h-2 rounded-full transition-all ${filters.rating === stars ? 'bg-brand-primary animate-pulse' : 'bg-white/5 group-hover:bg-white/20'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-40 hover:opacity-100"
                        onClick={clearFilters}
                        icon={X}
                    >
                        Reset Coordinates
                    </Button>
                </aside>

                {/* MAIN GRID */}
                <div className="flex-1">
                    {/* Sorting Bar */}
                    <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                        <div className="flex items-center gap-8">
                            <div className="flex items-center gap-3">
                                <LayoutGrid size={18} className="text-brand-primary" />
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Grid Matrix</span>
                            </div>
                        </div>
                        <div className="relative group">
                            <select
                                value={filters.sort}
                                onChange={(e) => updateFilter('sort', e.target.value)}
                                className="appearance-none bg-white/[0.02] border border-white/5 rounded-xl py-4 pl-6 pr-14 text-[10px] font-black text-white uppercase tracking-[0.2em] hover:border-brand-primary/40 focus:outline-none cursor-pointer transition-all"
                            >
                                <option value="newest">Recent Synthesis</option>
                                <option value="popular">High Traffic</option>
                                <option value="rating">Top Rated</option>
                                <option value="price-low">Credits: Ascending</option>
                                <option value="price-high">Credits: Descending</option>
                            </select>
                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none group-hover:text-brand-primary transition-colors" size={16} />
                        </div>
                    </div>

                    {loading ? (
                        <div className="h-[60vh] flex flex-col items-center justify-center space-y-8">
                            <div className="relative">
                                <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                                <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                            </div>
                            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] animate-pulse">Synchronizing Data Streams...</p>
                        </div>
                    ) : (
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {courses.length > 0 ? (
                                    courses.map(course => (
                                        <motion.div
                                            key={course._id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Link to={`/course/${course._id}`}>
                                                <Card hover padding="p-0" className="group h-full flex flex-col overflow-hidden border-white/5 bg-white/[0.01]">
                                                    <div className="aspect-video relative overflow-hidden bg-black">
                                                        <img
                                                            src={getAssetUrl(course.thumbnail)}
                                                            alt={course.title}
                                                            className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                                                        <div className="absolute top-5 right-5 z-20">
                                                            <button
                                                                onClick={(e) => toggleWishlist(e, course._id)}
                                                                className={`p-3 rounded-2xl backdrop-blur-md transition-all border ${wishlist.includes(course._id) ? 'bg-brand-primary border-brand-primary text-black' : 'bg-black/40 border-white/10 text-white/40 hover:text-white hover:border-white/30 shadow-2xl'}`}
                                                            >
                                                                <Heart size={18} fill={wishlist.includes(course._id) ? "currentColor" : "none"} />
                                                            </button>
                                                            <button
                                                                onClick={(e) => handleShare(e, course)}
                                                                className="p-3 rounded-2xl backdrop-blur-md bg-black/40 border border-white/10 text-white/40 hover:text-white hover:border-white/30 shadow-2xl transition-all"
                                                                title="Share & Earn"
                                                            >
                                                                <Share2 size={18} />
                                                            </button>
                                                        </div>

                                                        <div className="absolute bottom-5 left-5">
                                                            <Badge variant="primary" size="sm" className="shadow-2xl">{course.category}</Badge>
                                                        </div>
                                                    </div>

                                                    <div className="p-8 flex flex-col flex-1 gap-6">
                                                        <div className="space-y-3">
                                                            <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.2em] text-white/40">
                                                                <div className="flex items-center gap-1.5 text-yellow-500">
                                                                    <Star size={12} fill="currentColor" />
                                                                    <span className="text-white">{course.rating || 4.9}</span>
                                                                </div>
                                                                <div className="w-1 h-1 bg-white/10 rounded-full" />
                                                                <div className="flex items-center gap-1.5">
                                                                    <Zap size={12} className="text-brand-primary" />
                                                                    <span>{course.level}</span>
                                                                </div>
                                                            </div>
                                                            <h3 className="text-xl font-black uppercase tracking-tight leading-tight text-white group-hover:text-brand-primary transition-colors line-clamp-2">
                                                                {course.title}
                                                            </h3>
                                                            <p className="text-[11px] font-medium text-white/30 uppercase tracking-widest line-clamp-1">
                                                                By {course.instructorId?.name || 'Architect Primus'}
                                                            </p>
                                                        </div>

                                                        <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                                                            <div className="space-y-1">
                                                                <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.3em] block">Domain Access</span>
                                                                <span className="text-2xl font-black italic text-white">${course.price}</span>
                                                            </div>
                                                            <div className="flex gap-2">
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        e.stopPropagation();
                                                                        setSelectedCourse(course);
                                                                        setShowPaymentModal(true);
                                                                    }}
                                                                    className="p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl text-brand-primary hover:bg-brand-primary hover:text-black transition-all group/btn"
                                                                >
                                                                    <ShoppingCart size={18} />
                                                                </button>
                                                                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-white/20 group-hover:text-brand-primary group-hover:border-brand-primary/20 transition-all">
                                                                    <ArrowRight size={18} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Card>
                                            </Link>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="col-span-full py-32 flex flex-col items-center justify-center border border-white/5 rounded-[3rem] bg-white/[0.01] text-center px-10">
                                        <div className="w-24 h-24 bg-white/[0.02] border border-white/5 rounded-[2.5rem] flex items-center justify-center text-white/10 mb-8">
                                            <Search size={48} />
                                        </div>
                                        <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white/60 mb-4">Coordinates Null</h3>
                                        <p className="text-white/20 font-medium max-w-sm mb-12">No signals match your current sector filters. Readjust your navigation parameters.</p>
                                        <Button onClick={clearFilters} variant="primary" icon={Zap}>Reset Matrix</Button>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>
            </div>

            {/* MOBILE FILTERS (Overlay/Slide-in could be complex, keeping simpler modal-ish feel) */}
            <AnimatePresence>
                {showMobileFilters && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="w-full max-w-md"
                        >
                            <Card padding="p-8" glass className="space-y-8 max-h-[90vh] overflow-y-auto custom-scrollbar">
                                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                    <h2 className="text-2xl font-black uppercase italic tracking-tighter">Filter Matrix</h2>
                                    <button onClick={() => setShowMobileFilters(false)} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Sectors</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {categories.map(cat => (
                                                <button
                                                    key={cat}
                                                    onClick={() => updateFilter('category', cat)}
                                                    className={`px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${filters.category === cat ? 'bg-brand-primary border-brand-primary text-black' : 'bg-white/5 border-white/5 text-white/40'}`}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Credits (Max ${filters.maxPrice})</h3>
                                        <input
                                            type="range"
                                            min="0"
                                            max="1000"
                                            step="10"
                                            value={filters.maxPrice}
                                            onChange={(e) => updateFilter('maxPrice', parseInt(e.target.value))}
                                            className="w-full h-1.5 bg-white/10 rounded-full appearance-none accent-brand-primary"
                                        />
                                    </div>

                                    <Button className="w-full" onClick={() => setShowMobileFilters(false)} icon={ShieldCheck}>Synchronize</Button>
                                    <button onClick={() => { clearFilters(); setShowMobileFilters(false); }} className="w-full text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-red-500 transition-colors">Wipe All Filters</button>
                                </div>
                            </Card>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CourseBrowse;
