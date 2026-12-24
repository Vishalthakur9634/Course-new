import React from 'react';

const Badge = ({
    children,
    variant = 'secondary',
    className = '',
    size = 'md'
}) => {
    const variants = {
        primary: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
        secondary: 'bg-white/5 text-white/60 border-white/10',
        success: 'bg-green-500/10 text-green-500 border-green-500/20',
        warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        danger: 'bg-red-500/10 text-red-500 border-red-500/20',
        ghost: 'bg-transparent text-white/40 border-white/5'
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-[9px]',
        md: 'px-3 py-1 text-[10px]',
        lg: 'px-4 py-1.5 text-xs'
    };

    return (
        <span className={`
      inline-flex items-center justify-center font-bold uppercase tracking-widest border rounded-full
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}>
            {children}
        </span>
    );
};

export default Badge;
