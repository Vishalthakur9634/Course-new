import React from 'react';
import { motion } from 'framer-motion';
import {
    Layout,
    Zap,
    Target,
    Terminal,
    BookOpen,
    Users,
    Settings,
    ChevronRight,
    Trophy,
    Cpu,
    Briefcase
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InstructorGlobalConfig = () => {
    const navigate = useNavigate();

    const sections = [
        {
            title: "Course Programs",
            desc: "Manage Bootcamps, Cohorts, and Live Sessions",
            icon: Users,
            color: "blue",
            link: "/instructor/bootcamps",
            stats: "4 Active Cohorts"
        },
        {
            title: "Algorithm Arena",
            desc: "Configure Code Playground & Practice Templates",
            icon: Terminal,
            color: "green",
            link: "/instructor/code-challenges",
            stats: "128 Templates"
        },
        {
            title: "Interview Question Bank",
            desc: "Curate Role-based Interview Questions",
            icon: Target,
            color: "purple",
            link: "/instructor/questions",
            stats: "450 Questions"
        },
        {
            title: "Learning Paths",
            desc: "Structure Multi-course Learning Journeys",
            icon: BookOpen,
            color: "orange",
            link: "/instructor/learning-paths",
            stats: "15 Paths Created"
        },
        {
            title: "Gamification Engine",
            desc: "Manage XP, Missions, Badges, and Rewards",
            icon: Trophy,
            color: "yellow",
            link: "/instructor/missions",
            stats: "Active System"
        },
        {
            title: "AI Configuration",
            desc: "Configure Neural Tutor & AI Grading Parameters",
            icon: Cpu,
            color: "emerald",
            link: "/instructor/ai-config",
            stats: "v2.4 Active"
        },
        {
            title: "Placement Hub",
            desc: "Manage Hiring Channels & Job Postings",
            icon: Briefcase,
            color: "indigo",
            link: "/instructor/jobs",
            stats: "85 Open Roles"
        },
        {
            title: "Platform Settings",
            desc: "Global Branding & Access Control",
            icon: Settings,
            color: "rose",
            link: "/instructor/settings",
            stats: "Enterprise Ready"
        }
    ];

    const getColorClass = (color) => {
        const colors = {
            blue: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
            green: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30",
            purple: "from-purple-500/20 to-fuchsia-500/20 text-purple-400 border-purple-500/30",
            orange: "from-orange-500/20 to-amber-500/20 text-orange-400 border-orange-500/30",
            yellow: "from-yellow-500/20 to-orange-500/20 text-yellow-500 border-yellow-500/30",
            emerald: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
            indigo: "from-indigo-500/20 to-blue-500/20 text-indigo-400 border-indigo-500/30",
            rose: "from-rose-500/20 to-pink-500/20 text-rose-400 border-rose-500/30"
        };
        return colors[color] || colors.blue;
    };

    return (
        <div className="min-h-screen bg-dark-bg text-white p-6 md:p-12 font-orbit">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-5xl font-black italic tracking-tighter mb-4">
                            GLOBAL <span className="text-brand-primary">COMMAND</span>
                        </h1>
                        <p className="text-dark-muted text-lg font-bold uppercase tracking-[0.2em]">
                            Instructor Content & System Management
                        </p>
                    </div>

                    <div className="flex items-center gap-4 bg-dark-layer1 border border-white/5 p-4 rounded-2xl">
                        <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                            <Zap className="text-brand-primary fill-brand-primary" size={24} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-dark-muted uppercase">System Status</p>
                            <p className="text-sm font-black text-white">OPERATIONAL</p>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sections.map((section, idx) => {
                        const Icon = section.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => navigate(section.link)}
                                className={`group bg-dark-layer1 border rounded-3xl p-8 cursor-pointer hover:scale-[1.02] transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${getColorClass(section.color)}`}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                        <Icon size={28} />
                                    </div>
                                    <ChevronRight size={20} className="text-dark-muted group-hover:text-white transition-colors" />
                                </div>

                                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight italic">
                                    {section.title}
                                </h3>
                                <p className="text-dark-muted text-sm font-medium mb-6 leading-relaxed">
                                    {section.desc}
                                </p>

                                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[10px] uppercase font-black tracking-widest opacity-60">Status</span>
                                    <span className="text-xs font-black uppercase tracking-wider">{section.stats}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <footer className="mt-20 p-8 rounded-[2.5rem] bg-gradient-to-r from-brand-primary/10 to-transparent border border-brand-primary/20">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-3xl bg-brand-primary flex items-center justify-center shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.3)]">
                                <Layout size={40} className="text-dark-bg" />
                            </div>
                            <div>
                                <h4 className="text-2xl font-black text-white italic uppercase">Enterprise Control</h4>
                                <p className="text-dark-muted font-medium">All changes are logged and applied across the training network.</p>
                            </div>
                        </div>
                        <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-brand-primary hover:text-white transition-all transform hover:-translate-y-1">
                            Download Audit Logs
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default InstructorGlobalConfig;
