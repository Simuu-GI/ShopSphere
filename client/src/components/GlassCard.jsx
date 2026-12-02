import React from 'react';

const GlassCard = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl transition-all duration-300 border backdrop-blur-md 
        glass-effect-light dark:glass-effect-dark 
        hover:shadow-xl hover:scale-[1.01] hover:border-indigo-500/30 
        ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
