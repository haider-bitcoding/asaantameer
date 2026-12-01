import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  href, 
  onClick, 
  type = 'button',
  className = '',
  target,
  rel
}) => {
  const baseClasses = "inline-flex items-center justify-center font-heading tracking-wider font-bold rounded transition shadow-sm cursor-pointer select-none";
  
  const variants = {
    primary: "bg-brand-orange hover:bg-brand-orange-hover text-dark-primary py-3.5 px-6 text-sm uppercase",
    primaryLarge: "bg-brand-orange hover:bg-brand-orange-hover text-dark-primary py-4 px-8 text-sm uppercase shadow-md",
    surface: "bg-dark-surface hover:bg-slate-800 border border-white/20 text-white py-4 px-8 text-sm uppercase",
    whatsapp: "bg-emerald-700 hover:bg-emerald-800 text-white py-3.5 px-6 text-sm uppercase shadow-sm",
    call: "bg-dark-surface hover:bg-slate-800 border border-white/20 text-white py-3 px-5 text-sm uppercase"
  };

  const selectedClass = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={selectedClass} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={selectedClass}>
      {children}
    </button>
  );
};

export default Button;
