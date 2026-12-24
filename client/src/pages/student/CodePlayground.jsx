import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Code, Play, Save, RotateCcw, Copy, Download, Terminal,
    Sparkles, Zap, Loader2, ChevronRight, Activity,
    Layers, Search, Book, Target, Award, Plus
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const CodePlayground = () => {
    const [templates, setTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState('');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [loading, setLoading] = useState(true);
    const [filterDifficulty, setFilterDifficulty] = useState('all');
    const editorRef = useRef(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const canCreate = ['instructor', 'admin', 'superadmin'].includes(user.role);

    const languages = ['javascript', 'python', 'java', 'cpp'];
    const difficulties = ['all', 'Junior', 'Mid-Level', 'Senior'];

    useEffect(() => {
        fetchTemplates();
    }, [language]);

    const fetchTemplates = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/code-templates/templates', {
                params: { language }
            });
            setTemplates(data);
        } catch (error) {
            console.error('Error fetching templates:', error);
            toast.error('Failed to load templates');
        } finally {
            setLoading(false);
        }
    };

    const handleTemplateSelect = (template) => {
        setSelectedTemplate(template);
        setCode(template.starterCode);
        setLanguage(template.language);
        setOutput('');
        toast.success(`Loaded: ${template.title}`);
    };

    const runCode = async () => {
        setIsRunning(true);
        setOutput('⚡ Initializing Runtime Environment...\n');

        try {
            const { data } = await api.post('/code-templates/execute', {
                code,
                language
            });

            if (data.success) {
                setOutput(`✅ Execution successful\n\n${data.output}\n\n⏱️ Time: ${data.executionTime.toFixed(2)}ms\n💾 Memory: ${data.memoryUsed.toFixed(2)}MB`);
                toast.success('Code executed successfully');
            }
        } catch (error) {
            setOutput(`❌ Execution failed\n\n${error.response?.data?.message || error.message}`);
            toast.error('Execution failed');
        } finally {
            setIsRunning(false);
        }
    };

    const submitSolution = async () => {
        if (!selectedTemplate) {
            toast.error('Select a challenge first');
            return;
        }

        try {
            const { data } = await api.post('/code-templates/submit', {
                templateId: selectedTemplate._id,
                code,
                language
            });

            if (data.passed) {
                toast.success(`🎉 All ${data.totalTests} test cases passed!`);
                setOutput(`✅ SUCCESS!\n\n${data.message}\n\nTests Passed: ${data.testsPassed}/${data.totalTests}\n\n🏆 Challenge completed!`);
            } else {
                toast.error('Some test cases failed');
                setOutput(`❌ FAILED\n\n${data.message}\n\nTests Passed: ${data.testsPassed}/${data.totalTests}`);
            }
        } catch (error) {
            toast.error('Submission failed');
        }
    };

    const resetCode = () => {
        if (selectedTemplate) {
            setCode(selectedTemplate.starterCode);
            setOutput('');
            toast.success('Code reset to starter template');
        }
    };

    const copyCode = () => {
        navigator.clipboard.writeText(code);
        toast.success('Code copied to clipboard');
    };

    const filteredTemplates = templates.filter(t =>
        filterDifficulty === 'all' || t.difficulty === filterDifficulty
    );

    const stats = [
        { label: 'Templates', value: templates.length, icon: Code },
        { label: 'Languages', value: new Set(templates.map(t => t.language)).size, icon: Layers },
        { label: 'Challenges', value: templates.filter(t => t.category === 'Challenge').length, icon: Target },
        { label: 'XP Earned', value: '0', icon: Award }
    ];

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 bg-brand-primary/20 blur-2xl animate-pulse rounded-full" />
                </div>
                <p className="mt-8 text-[10px] uppercase font-black tracking-[0.4em] opacity-40">Loading Playground...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark-bg font-inter p-4 md:p-10 max-w-[1800px] mx-auto relative overflow-hidden">
            {/* Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,157,0.03)_0%,transparent_50%)]" />
            </div>

            <div className="relative z-10 space-y-8">
                {/* Header */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-2xl shadow-green-500/20">
                                <Code className="text-white" size={32} />
                            </div>
                            <div className="space-y-1">
                                <Badge variant="primary" className="bg-green-500/10 text-green-500 border-green-500/20">Live Coding</Badge>
                                <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">
                                    Code <span className="text-green-500">Playground.</span>
                                </h1>
                            </div>
                        </div>
                        <p className="text-dark-muted text-lg max-w-2xl font-medium tracking-tight opacity-70">
                            Practice coding challenges, experiment with templates, and build your skills.
                        </p>
                    </div>

                    {canCreate && (
                        <Button
                            variant="primary"
                            icon={Plus}
                            onClick={() => navigate('/instructor/code-challenges')}
                        >
                            CREATE TEMPLATE
                        </Button>
                    )}
                </header>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, idx) => (
                        <Card key={idx} glass padding="p-8" className="border-white/5 hover:border-green-500/20 transition-all flex flex-col justify-between h-32 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <stat.icon size={60} />
                            </div>
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] font-black text-dark-muted uppercase tracking-[0.2em]">{stat.label}</p>
                                <stat.icon size={16} className="text-green-500" />
                            </div>
                            <p className="text-4xl font-black text-white tracking-tighter mt-auto">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                {/* Main Content: Split View */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Template Browser - Left Sidebar */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Language Selector */}
                        <Card glass padding="p-6">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Layers size={16} className="text-green-500" />
                                Language
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                {languages.map(lang => (
                                    <button
                                        key={lang}
                                        onClick={() => setLanguage(lang)}
                                        className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${language === lang
                                            ? 'bg-green-500 text-white shadow-lg'
                                            : 'bg-white/5 text-dark-muted hover:bg-white/10'
                                            }`}
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                        </Card>

                        {/* Difficulty Filter */}
                        <Card glass padding="p-6">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Target size={16} className="text-green-500" />
                                Difficulty
                            </h3>
                            <div className="flex gap-2">
                                {difficulties.map(diff => (
                                    <button
                                        key={diff}
                                        onClick={() => setFilterDifficulty(diff)}
                                        className={`flex-1 px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filterDifficulty === diff
                                            ? 'bg-green-500 text-white'
                                            : 'bg-white/5 text-dark-muted hover:bg-white/10'
                                            }`}
                                    >
                                        {diff === 'all' ? 'ALL' : diff === 'Mid-Level' ? 'MID' : diff.substring(0, 3)}
                                    </button>
                                ))}
                            </div>
                        </Card>

                        {/* Templates List */}
                        <Card glass padding="p-6" className="max-h-[600px] overflow-y-auto">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Book size={16} className="text-green-500" />
                                Templates ({filteredTemplates.length})
                            </h3>
                            <div className="space-y-3">
                                {filteredTemplates.map(template => (
                                    <button
                                        key={template._id}
                                        onClick={() => handleTemplateSelect(template)}
                                        className={`w-full text-left p-4 rounded-xl transition-all ${selectedTemplate?._id === template._id
                                            ? 'bg-green-500/20 border-2 border-green-500/40'
                                            : 'bg-white/5 border-2 border-white/5 hover:border-green-500/20'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-black text-white text-sm">{template.title}</h4>
                                            <Badge variant="ghost" className="text-[8px]">{template.difficulty}</Badge>
                                        </div>
                                        <p className="text-xs text-dark-muted line-clamp-2">{template.description}</p>
                                        {template.tags && template.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1 mt-2">
                                                {template.tags.slice(0, 3).map((tag, idx) => (
                                                    <span key={idx} className="px-2 py-0.5 bg-white/5 rounded text-[8px] font-bold text-dark-muted uppercase">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Code Editor & Output - Main Area */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Editor */}
                        <Card glass padding="p-0" className="overflow-hidden">
                            <div className="flex items-center justify-between p-4 border-b border-white/5">
                                <div className="flex items-center gap-3">
                                    <Terminal size={20} className="text-green-500" />
                                    <h3 className="font-black text-white uppercase tracking-widest text-sm">
                                        {selectedTemplate ? selectedTemplate.title : 'Code Editor'}
                                    </h3>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" icon={RotateCcw} onClick={resetCode}>
                                        RESET
                                    </Button>
                                    <Button variant="ghost" size="sm" icon={Copy} onClick={copyCode}>
                                        COPY
                                    </Button>
                                </div>
                            </div>
                            <div className="h-[400px]">
                                <Editor
                                    height="100%"
                                    language={language}
                                    value={code}
                                    onChange={(value) => setCode(value || '')}
                                    theme="vs-dark"
                                    options={{
                                        minimap: { enabled: false },
                                        fontSize: 14,
                                        lineNumbers: 'on',
                                        scrollBeyondLastLine: false,
                                        automaticLayout: true,
                                        tabSize: 2
                                    }}
                                    onMount={(editor) => { editorRef.current = editor; }}
                                />
                            </div>
                            <div className="flex items-center gap-3 p-4 border-t border-white/5 bg-white/[0.02]">
                                <Button
                                    variant="primary"
                                    icon={isRunning ? Loader2 : Play}
                                    onClick={runCode}
                                    disabled={isRunning}
                                >
                                    {isRunning ? 'RUNNING...' : 'RUN CODE'}
                                </Button>
                                {selectedTemplate && (
                                    <Button
                                        variant="ghost"
                                        icon={Award}
                                        onClick={submitSolution}
                                    >
                                        SUBMIT SOLUTION
                                    </Button>
                                )}
                            </div>
                        </Card>

                        {/* Output Console */}
                        <Card glass padding="p-0" className="overflow-hidden">
                            <div className="flex items-center gap-3 p-4 border-b border-white/5">
                                <Activity size={20} className="text-green-500" />
                                <h3 className="font-black text-white uppercase tracking-widest text-sm">Console Output</h3>
                            </div>
                            <div className="p-6 bg-black/40 min-h-[200px] max-h-[300px] overflow-y-auto font-mono text-sm">
                                <pre className="text-green-400 whitespace-pre-wrap">
                                    {output || '// Output will appear here after running code...'}
                                </pre>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodePlayground;
