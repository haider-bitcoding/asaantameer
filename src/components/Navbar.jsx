import React from 'react';
import { companyInfo, createWhatsAppLink } from '../data/companyData';
import Button from './Button';

const Navbar = () => {
  return (
    <header className="border-b border-white/10 bg-dark-primary/95 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Micro-Bar */}
        <div className="py-2 border-b border-white/5 flex flex-wrap justify-between items-center text-[11px] uppercase tracking-wider text-slate-400">
          <span className="flex items-center gap-1.5 font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-contractor-red animate-pulse"></span>
            LAHORE CERTIFIED MULTI-SERVICE CONTRACTOR
          </span>
          
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a 
              href={companyInfo.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white flex items-center gap-1 text-slate-300 transition"
              title="AsaanTameer Instagram"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <span>•</span>
            
            {/* Facebook */}
            <a 
              href={companyInfo.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white flex items-center gap-1 text-slate-300 transition"
              title="AsaanTameer Facebook"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z"/></svg>
              <span className="hidden sm:inline">Facebook</span>
            </a>
            <span>•</span>

            {/* Phone Link */}
            <a href={`tel:${companyInfo.phoneRaw}`} className="hover:text-white font-semibold text-white">
              📞 {companyInfo.phone}
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3">
            <img src="./images/logo.webp" alt="AsaanTameer Logo" className="w-10 h-10 rounded border border-contractor-red shadow-sm object-cover" />
            <div>
              <span className="font-heading text-2xl font-bold tracking-tight text-white block leading-none">
                ASAAN<span className="text-contractor-red">TAMEER</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">Construction • Fabrication • Fit-outs</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <a href="#about" className="hover:text-contractor-red transition">About</a>
            <a href="#services" className="hover:text-contractor-red transition">Services</a>
            <a href="#projects" className="hover:text-contractor-red transition">Projects</a>
            <a href="#reviews" className="hover:text-contractor-red transition">Reviews</a>
            <a href="#areas" className="hover:text-contractor-red transition">Areas</a>
            <a href="#faq" className="hover:text-contractor-red transition">FAQ</a>
            <a href="#contact" className="hover:text-contractor-red transition">Contact</a>
          </nav>

          {/* Action Button: Direct WhatsApp Forward */}
          <div className="flex items-center gap-3">
            <Button 
              href={createWhatsAppLink("Hi AsaanTameer, I would like to request a free estimate for my project.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              FREE ESTIMATE
            </Button>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
