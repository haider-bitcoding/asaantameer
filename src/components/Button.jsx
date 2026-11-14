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
    primary: "bg-contractor-red hover-bg-contractor-red text-white py-3.5 px-6 text-xs uppercase",
    primaryLarge: "bg-contractor-red hover-bg-contractor-red text-white py-4 px-8 text-sm uppercase shadow-md",
    surface: "bg-dark-surface hover:bg-slate-800 border border-white/20 text-white py-4 px-8 text-sm uppercase",
    whatsapp: "bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-6 text-xs uppercase shadow-sm",
    call: "bg-dark-surface hover:bg-slate-800 border border-white/20 text-white py-3 px-5 text-xs uppercase"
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
