import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar, MapPin, Video, Users, Search, Filter,
    ArrowRight, Bookmark, Share2, Star, Zap, Clock,
    LayoutGrid, List, Plus, X, Loader2, Link as LinkIcon,
    Trash2, CheckCircle
} from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const EventsHub = () => {
    const [viewMode, setViewMode] = useState('grid');
    const [activeCategory, setActiveCategory] = useState('upcoming');
    const [events, setEvents] = useState([]);
    const [bookmarkedEvents, setBookmarkedEvents] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [selectedEventDetails, setSelectedEventDetails] = useState(null);
    const [rsvpLoading, setRsvpLoading] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        type: 'Workshop',
        isFeatured: false,
        thumbnail: ''
    });

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const canCreate = ['instructor', 'superadmin', 'admin'].includes(user.role);

    useEffect(() => {
        fetchEvents();
        const saved = JSON.parse(localStorage.getItem('bookmarkedEvents') || '[]');
        setBookmarkedEvents(saved);
    }, []);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/events');
            setEvents(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching events:', error);
            toast.error('Event synchronization failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await api.post('/events', formData);
            toast.success('Event protocol initialized');
            setShowCreateModal(false);
            setFormData({ title: '', description: '', date: '', time: '', location: '', type: 'Workshop', isFeatured: false, thumbnail: '' });
            fetchEvents();
        } catch (error) {
            toast.error('Event creation failed');
        } finally {
            setIsSaving(false);
        }
    };

    const handleRSVP = async (event) => {
        setRsvpLoading(event._id);
        try {
            const { data } = await api.post(`/events/${event._id}/rsvp`);
            toast.success(data.message);
            fetchEvents();
        } catch (error) {
            toast.error('RSVP protocol failure');
        } finally {
            setRsvpLoading(null);
        }
    };

    const toggleBookmark = (eventId) => {
        const isBookmarked = bookmarkedEvents.includes(eventId);
        let newBookmarks;
        if (isBookmarked) {
            newBookmarks = bookmarkedEvents.filter(id => id !== eventId);
            toast.success('Event Signal De-indexed');
        } else {
            newBookmarks = [...bookmarkedEvents, eventId];
            toast.success('Event Signal Locked');
        }
        setBookmarkedEvents(newBookmarks);
        localStorage.setItem('bookmarkedEvents', JSON.stringify(newBookmarks));
    };

    const handleDeleteEvent = async (eventId) => {
        if (!window.confirm('Terminate this event protocol?')) return;
        try {
            await api.delete(`/events/${eventId}`);
            toast.success('Event Signal Terminated');
            fetchEvents();
        } catch (error) {
            toast.error('Decommissioning failed');
        }
    };

    const generateCalendarUrl = (event) => {
        const title = encodeURIComponent(event.title);
        const details = encodeURIComponent(event.description);
        const location = encodeURIComponent(event.location);
        const date = new Date(event.date).toISOString().replace(/-|:|\.\d\d\d/g, "");
        return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${date}/${date}`;
    };

    const now = new Date();
    const categories = {
        all: events,
        upcoming: events.filter(e => new Date(e.date) >= now),
        past: events.filter(e => new Date(e.date) < now),
        live: events.filter(e => e.isFeatured && new Date(e.date).toDateString() === now.toDateString())
    };

    const stats = [
        { label: 'Total Events', value: events.length, icon: Calendar },
        { label: 'Active RSVPs', value: events.reduce((acc, e) => acc + (e.attendees?.length || 0), 0), icon: Users },
        { label: 'Locations', value: [...new Set(events.map(e => e.location))].length, icon: MapPin },
        { label: 'This Month', value: events.filter(e => new Date(e.date).getMonth() === now.getMonth()).length, icon: Star }
    ];

    const currentEvents = categories[activeCategory] || events;

    const filteredEvents = currentEvents.filter(e =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (e.description && e.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    if (loading && events.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-pink-500/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Loading Events...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 relative">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-[1600px] mx-auto space-y-16">
                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-pink-500/20">
                                <Calendar className="text-white" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary" className="bg-pink-500/10 text-pink-500 border-pink-500/20">Community Gatherings</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Events <span className="text-pink-500">Nexus.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Discover workshops, conferences, and networking meetups.
                        </p>
                    </div>

                    {canCreate && (
                        <Button variant="primary" icon={Plus} onClick={() => setShowCreateModal(true)}>
                            CREATE EVENT
                        </Button>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-8" className="border-white/5 hover:border-pink-500/20 transition-all flex flex-col justify-between h-32 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={60} />
                            </div>
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.2em]">{stat.label}</p>
                                <stat.icon size={16} className="text-pink-500" />
                            </div>
                            <p className="text-4xl font-black text-white tracking-tighter mt-auto">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                {/* Search and Filters */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                    <div className="flex gap-2 items-center">
                        {['upcoming', 'past', 'all'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-3 rounded-2xl text-[11px] font-black capitalize transition-all uppercase tracking-widest ${activeCategory === cat ? 'bg-pink-500 text-white shadow-lg' : 'bg-white/5 text-dark-muted hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 w-full lg:w-auto">
                        <div className="relative flex-1 lg:w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-pink-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="FIND EVENT..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 text-[11px] font-black uppercase tracking-widest text-white focus:outline-none focus:border-pink-500/40 focus:bg-white/[0.08] transition-all"
                            />
                        </div>
                        <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
                            <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-dark-muted'}`}>
                                <LayoutGrid size={20} />
                            </button>
                            <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-dark-muted'}`}>
                                <List size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content List */}
                <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                    {filteredEvents.length > 0 ? filteredEvents.map((event) => (
                        <motion.div
                            key={event._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                        >
                            <Card glass padding="p-0" className={`border-white/5 hover:border-pink-500/30 transition-all overflow-hidden ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}>
                                <div className={`relative ${viewMode === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'h-56'}`}>
                                    <div className="absolute top-4 right-4 z-20 flex gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleBookmark(event._id);
                                            }}
                                            className={`p-3 rounded-xl backdrop-blur-md border transition-all ${bookmarkedEvents.includes(event._id)
                                                ? 'bg-pink-500 border-pink-500 text-white'
                                                : 'bg-black/40 border-white/10 text-white hover:bg-black/60'
                                                }`}
                                        >
                                            <Bookmark size={16} fill={bookmarkedEvents.includes(event._id) ? "currentColor" : "none"} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigator.clipboard.writeText(window.location.origin + '/events/' + event._id);
                                                toast.success('Nexus Link Transmitted to Clipboard');
                                            }}
                                            className="p-3 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-all"
                                        >
                                            <Share2 size={16} />
                                        </button>
                                        {(user.role === 'superadmin' || user._id === event.organizer?._id) && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteEvent(event._id);
                                                }}
                                                className="p-3 rounded-xl bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent z-10" />
                                    {event.isFeatured && (
                                        <div className="absolute top-4 left-4 z-20">
                                            <Badge variant="primary" className="bg-pink-500/90 text-white text-[8px]">
                                                <Zap size={10} fill="currentColor" className="mr-1" /> FEATURED
                                            </Badge>
                                        </div>
                                    )}
                                    {event.thumbnail ? (
                                        <img src={event.thumbnail} alt={event.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-pink-500/10 to-purple-600/10 flex items-center justify-center">
                                            <Calendar size={48} className="text-white/10" />
                                        </div>
                                    )}
                                    <div
                                        onClick={() => setSelectedEventDetails(event)}
                                        className="absolute inset-0 z-15 cursor-pointer"
                                    />
                                </div>

                                <div className="p-8 flex flex-col justify-between flex-1">
                                    <div className="cursor-pointer" onClick={() => setSelectedEventDetails(event)}>
                                        <div className="flex justify-between items-start mb-4">
                                            <Badge variant="ghost" className="text-[8px]">{event.type}</Badge>
                                            {event.organizer && (
                                                <span className="text-[9px] font-black text-dark-muted uppercase tracking-widest italic flex items-center gap-1">
                                                    By <span className="text-white">{event.organizer.name}</span>
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-4 group-hover:text-pink-500 transition-colors leading-tight">{event.title}</h3>
                                        <p className="text-dark-muted text-[10px] font-medium leading-relaxed mb-6 line-clamp-2 uppercase tracking-wider opacity-60">
                                            {event.description}
                                        </p>

                                        <div className="space-y-4 mb-8">
                                            <div className="flex items-center gap-3 text-dark-muted text-sm font-bold">
                                                <Calendar size={18} className="text-pink-500" />
                                                {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                            </div>
                                            <div className="flex items-center gap-3 text-dark-muted text-sm font-bold">
                                                <Clock size={18} className="text-pink-500" />
                                                {event.time}
                                            </div>
                                            <div className="flex items-center gap-3 text-dark-muted text-sm font-bold">
                                                <MapPin size={18} className="text-pink-500" />
                                                {event.location}
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="w-8 h-8 rounded-full bg-dark-layer2 border-2 border-dark-bg flex items-center justify-center text-[10px] font-bold text-white">
                                                        U{i}
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-xs text-dark-muted font-bold uppercase tracking-wider">{(event.attendees?.length || 0)} Attending</span>
                                        </div>

                                        <Button
                                            variant={event.attendees?.includes(user._id) ? 'ghost' : 'primary'}
                                            className="w-full"
                                            icon={rsvpLoading === event._id ? Loader2 : (event.attendees?.includes(user._id) ? CheckCircle : ArrowRight)}
                                            onClick={() => handleRSVP(event)}
                                            loading={rsvpLoading === event._id}
                                        >
                                            {event.attendees?.includes(user._id) ? 'SEAT RESERVED' : 'SECURE SPOT'}
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    )) : (
                        <div className="col-span-full text-center py-32 bg-white/[0.02] rounded-3xl border-2 border-dashed border-white/5">
                            <Calendar size={64} className="text-dark-muted mx-auto mb-6 opacity-10" />
                            <h3 className="text-3xl font-black text-white mb-2 italic tracking-tighter uppercase">No Events Found</h3>
                            <p className="text-dark-muted text-lg">Check back for workshops and conferences</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                            onClick={() => setShowCreateModal(false)}
                        />
                        <motion.form
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onSubmit={handleCreateEvent}
                            className="relative w-full max-w-2xl bg-dark-bg border border-white/10 rounded-[2.5rem] p-10 shadow-2xl space-y-8 overflow-y-auto max-h-[90vh]"
                        >
                            <div className="flex justify-between items-center border-b border-white/5 pb-6">
                                <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Create <span className="text-pink-500">Event</span></h2>
                                <button type="button" onClick={() => setShowCreateModal(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-dark-muted hover:text-white hover:bg-white/10 transition-colors"><X size={20} /></button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-black text-dark-muted uppercase tracking-widest pl-1">Event Title</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none font-bold"
                                        placeholder="React Summit 2026"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-black text-dark-muted uppercase tracking-widest pl-1">Location</label>
                                    <input
                                        type="text"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none font-bold"
                                        placeholder="San Francisco / Online"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-black text-dark-muted uppercase tracking-widest pl-1">Date</label>
                                    <input
                                        type="date"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none font-bold"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-black text-dark-muted uppercase tracking-widest pl-1">Time</label>
                                    <input
                                        type="time"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none font-bold"
                                        value={formData.time}
                                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-black text-dark-muted uppercase tracking-widest pl-1">Description</label>
                                <textarea
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-pink-500 outline-none h-40 font-medium resize-none"
                                    placeholder="Event details..."
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                disabled={isSaving}
                                className="w-full"
                                icon={isSaving ? Loader2 : Zap}
                            >
                                {isSaving ? "INITIALIZING..." : "LAUNCH EVENT"}
                            </Button>
                        </motion.form>
                    </div>
                )}
            </AnimatePresence>
            {/* Detail Modal */}
            <AnimatePresence>
                {selectedEventDetails && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                            onClick={() => setSelectedEventDetails(null)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-3xl bg-dark-bg border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(var(--brand-primary-rgb),0.1)]"
                        >
                            <div className="h-64 relative">
                                {selectedEventDetails.thumbnail ? (
                                    <img src={selectedEventDetails.thumbnail} alt="" className="w-full h-full object-cover opacity-40" />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-pink-500/20 to-purple-600/20" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />
                                <button
                                    onClick={() => setSelectedEventDetails(null)}
                                    className="absolute top-6 right-6 p-3 rounded-full bg-black/50 border border-white/10 text-white hover:bg-white/10 transition-all z-20"
                                >
                                    <X size={20} />
                                </button>
                                <div className="absolute bottom-8 left-10 z-10">
                                    <Badge variant="primary" className="mb-4">{selectedEventDetails.type}</Badge>
                                    <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">{selectedEventDetails.title}</h2>
                                </div>
                            </div>

                            <div className="p-10 space-y-10">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-2">
                                        <p className="text-[9px] font-black text-dark-muted uppercase tracking-widest">Temporal Node</p>
                                        <p className="text-sm font-bold text-white uppercase italic">{new Date(selectedEventDetails.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-2">
                                        <p className="text-[9px] font-black text-dark-muted uppercase tracking-widest">Local Phase</p>
                                        <p className="text-sm font-bold text-white uppercase italic">{selectedEventDetails.time}</p>
                                    </div>
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-2">
                                        <p className="text-[9px] font-black text-dark-muted uppercase tracking-widest">Sector location</p>
                                        <p className="text-sm font-bold text-white uppercase italic">{selectedEventDetails.location}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black text-pink-500 uppercase tracking-[0.3em]">Mission Parameters</h4>
                                    <p className="text-dark-muted text-sm leading-relaxed font-bold uppercase tracking-wide opacity-80">
                                        {selectedEventDetails.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                                    <Button
                                        variant={selectedEventDetails.attendees?.includes(user._id) ? 'ghost' : 'primary'}
                                        className="flex-1"
                                        onClick={() => handleRSVP(selectedEventDetails)}
                                        loading={rsvpLoading === selectedEventDetails._id}
                                        icon={selectedEventDetails.attendees?.includes(user._id) ? CheckCircle : Zap}
                                    >
                                        {selectedEventDetails.attendees?.includes(user._id) ? 'ACCESS GRANTED' : 'RESERVE PROTOCOL'}
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        className="gap-2"
                                        onClick={() => window.open(generateCalendarUrl(selectedEventDetails), '_blank')}
                                    >
                                        <Calendar size={18} /> SYNC
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        className="p-3"
                                        onClick={() => {
                                            navigator.clipboard.writeText(window.location.host + '/events/' + selectedEventDetails._id);
                                            toast.success('Link Indexed');
                                        }}
                                    >
                                        <LinkIcon size={18} />
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default EventsHub;
