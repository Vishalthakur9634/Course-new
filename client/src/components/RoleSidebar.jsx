import React, { useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Rocket, ChevronLeft, ChevronRight, LogOut
} from 'lucide-react';
import { navConfigs } from '../utils/navigation';
import { getAssetUrl } from '../utils/urlUtils';

const RoleSidebar = ({ user, onLogout, isCollapsed, setIsCollapsed }) => {
    const location = useLocation();
    const scrollRef = useRef(null);

    // Persist scroll position across route changes
    useEffect(() => {
        const savedScroll = localStorage.getItem(`sidebar-scroll-${user?.role}`);
        if (savedScroll && scrollRef.current) {
            scrollRef.current.scrollTop = parseInt(savedScroll, 10);
        }

        const handleScroll = () => {
            if (scrollRef.current) {
                localStorage.setItem(`sidebar-scroll-${user?.role}`, scrollRef.current.scrollTop);
            }
        };

        const navElement = scrollRef.current;
        if (navElement) {
            navElement.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (navElement) {
                navElement.removeEventListener('scroll', handleScroll);
            }
        };
    }, [user?.role]);

    const navItems = navConfigs[user?.role] || navConfigs.student;

    return (
        <div className="flex flex-col h-full bg-[#1a1a1a] border-r border-white/5 relative overflow-hidden group font-orbit">
            {/* Sidebar Header */}
            <div className={`p-6 border-b border-white/5 relative z-10 transition-all ${isCollapsed ? 'px-4' : 'px-8'}`}>
                <div className="flex items-center justify-between gap-4">
                    <AnimatePresence mode="wait">
                        {!isCollapsed && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex items-center gap-3 overflow-hidden"
                            >
                                <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center flex-shrink-0 border border-brand-primary/20">
                                    <Rocket size={18} className="text-brand-primary" />
                                </div>
                                <span className="text-base font-bold uppercase tracking-tight whitespace-nowrap text-white">
                                    Orbit<span className="text-brand-primary">Quest</span>
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-all text-dark-muted hover:text-white"
                    >
                        {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                {/* User Identity Module */}
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="mt-8 flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5"
                        >
                            <div className="relative">
                                <div className="w-10 h-10 rounded-lg bg-dark-layer2 p-0.5 border border-white/10 overflow-hidden">
                                    <img
                                        src={getAssetUrl(user?.avatar) || `https://ui-avatars.com/api/?name=${user?.name}&background=ffcc00&color=000`}
                                        alt=""
                                        className="w-full h-full rounded-md object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1a1a]" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-white truncate uppercase tracking-tight">{user?.name}</p>
                                <p className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">{user?.role}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation Section */}
            <nav
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar relative z-10"
            >
                <div>
                    <div className="space-y-1">
                        {navItems.map((item, idx) => {
                            if (item.type === 'divider') {
                                return !isCollapsed ? (
                                    <div key={idx} className="px-4 pt-6 pb-2">
                                        <p className="text-[10px] font-bold text-dark-muted uppercase tracking-wider">{item.label}</p>
                                    </div>
                                ) : <div key={idx} className="h-px bg-white/5 my-4 mx-2" />;
                            }

                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all relative overflow-hidden ${isActive
                                        ? 'text-brand-primary bg-white/5 shadow-sm'
                                        : 'text-dark-muted hover:text-white hover:bg-white/5'
                                        } ${isCollapsed ? 'justify-center px-2' : ''}`}
                                >
                                    <div className={`transition-all ${isActive ? 'scale-105' : 'group-hover:scale-105'}`}>
                                        <Icon size={20} />
                                    </div>
                                    {!isCollapsed && (
                                        <span className="text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap">
                                            {item.label}
                                        </span>
                                    )}
                                    {isActive && !isCollapsed && (
                                        <div className="absolute right-4 w-1 h-3 rounded-full bg-brand-primary" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Sidebar Footer */}
            <div className="p-6 border-t border-white/5 relative z-10">
                <button
                    onClick={onLogout}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-red-500/70 hover:text-red-500 hover:bg-red-500/10 transition-all ${isCollapsed ? 'justify-center px-2' : ''}`}
                >
                    <LogOut size={20} />
                    {!isCollapsed && <span className="text-[11px] font-bold uppercase tracking-wider text-xs">Log Out</span>}
                </button>
            </div>
        </div>
    );
};

export default RoleSidebar;
