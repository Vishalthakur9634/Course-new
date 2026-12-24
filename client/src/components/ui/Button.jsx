import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    className = '',
    icon: Icon,
    disabled = false,
    type = 'button',
    loading = false
}) => {
    const variants = {
        primary: 'bg-brand-primary text-dark-bg hover:opacity-90 shadow-[0_0_20px_rgba(255,161,22,0.2)]',
        secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10',
        outline: 'bg-transparent text-brand-primary border border-brand-primary/50 hover:bg-brand-primary/10',
        ghost: 'bg-transparent text-white/70 hover:text-white hover:bg-white/5',
        danger: 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20'
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-5 py-2.5 text-sm',
        lg: 'px-8 py-3.5 text-base',
        xl: 'px-10 py-5 text-lg font-bold uppercase tracking-wider'
    };

    return (
        <motion.button
            whileHover={!disabled && !loading ? { scale: 1.02, translateY: -2 } : {}}
            whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`
        relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
        >
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-inherit">
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                </div>
            )}
            <span className={`flex items-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
                {children}
            </span>

            {/* Shine effect on primary */}
            {variant === 'primary' && (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] pointer-events-none" />
            )}
        </motion.button>
    );
};

export default Button;
