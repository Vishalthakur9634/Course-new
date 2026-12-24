import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = true,
    glass = false,
    padding = 'p-6',
    onClick
}) => {
    return (
        <motion.div
            whileHover={hover && !onClick ? { y: -5 } : {}}
            whileTap={onClick ? { scale: 0.98 } : {}}
            onClick={onClick}
            className={`
        relative overflow-hidden rounded-[24px] border border-white/5 
        ${glass ? 'bg-white/[0.03] backdrop-blur-xl' : 'bg-white/[0.02]'}
        ${hover ? 'hover:border-white/10 hover:bg-white/[0.04] transition-colors duration-300' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${padding}
        ${className}
      `}
        >
            {/* Subtle Glow Effect on Hover */}
            {hover && (
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            )}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
};

export default Card;
