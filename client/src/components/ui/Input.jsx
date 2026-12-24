import React from 'react';

const Input = ({
    label,
    error,
    icon: Icon,
    className = '',
    ...props
}) => {
    return (
        <div className={`space-y-2 w-full ${className}`}>
            {label && (
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-primary transition-colors">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    {...props}
                    className={`
            w-full bg-white/[0.03] border border-white/5 rounded-xl py-3 px-4
            ${Icon ? 'pl-12' : ''}
            text-white placeholder:text-white/20 outline-none
            focus:bg-white/[0.05] focus:border-brand-primary/50 focus:ring-4 focus:ring-brand-primary/10
            transition-all duration-300
            ${error ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}
          `}
                />
            </div>
            {error && (
                <p className="text-[10px] font-bold text-red-500/80 ml-1 uppercase tracking-wider">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
