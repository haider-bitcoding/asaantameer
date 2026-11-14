import React from 'react';
import { companyInfo, createWhatsAppLink } from '../data/companyData';
import Button from './Button';

const Footer = () => {
  return (
    <footer className="bg-dark-primary text-slate-400 pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Giant Background Watermark */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 select-none pointer-events-none">
        <span className="font-heading text-5xl sm:text-7xl lg:text-8xl font-black text-white/5 block tracking-tight">
          ASAANTAMEER
        </span>
        <div className="dotted-accent text-lg mt-1">••••••••••••••••••••••••••••••••••••••••••••••••</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        {/* Navigation */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white tracking-wider mb-3">NAVIGATE</h5>
          <ul className="space-y-1.5 text-slate-400 font-medium">
            <li><a href="#about" className="hover:text-white transition">About</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
            <li><a href="#reviews" className="hover:text-white transition">Reviews</a></li>
            <li><a href="#areas" className="hover:text-white transition">Areas</a></li>
            <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white tracking-wider mb-3">SERVICES</h5>
          <ul className="space-y-1.5 text-slate-400 font-medium">
            <li>Aluminium Windows</li>
            <li>Shower Enclosures</li>
            <li>Modular Kitchens</li>
            <li>SS-304 Railings</li>
            <li>Fiberglass Sheds</li>
            <li>PVC Fluted Panels</li>
            <li>Full Renovation</li>
          </ul>
        </div>

        {/* Areas */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white tracking-wider mb-3">WHERE WE WORK</h5>
          <ul className="space-y-1.5 text-slate-400 font-medium">
            <li>DHA Lahore (1-9)</li>
            <li>Bahria Town</li>
            <li>Gulberg & Model Town</li>
            <li>Johar Town</li>
            <li>Wapda Town</li>
            <li>Lake City</li>
            <li>All Lahore Areas</li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div>
          <h5 className="font-heading text-sm font-bold text-white tracking-wider mb-3">CONTACT</h5>
          <p className="text-slate-300 font-semibold mb-1">{companyInfo.phone}</p>
          <p className="text-slate-400 mb-1">{companyInfo.email}</p>
          <p className="text-slate-400 mb-2">{companyInfo.location}</p>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3 my-2">
            <a 
              href={companyInfo.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition" 
              title="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a 
              href={companyInfo.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition" 
              title="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z"/></svg>
            </a>
          </div>

          <Button 
            href={createWhatsAppLink("Hi AsaanTameer, I would like a free estimate.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="!py-2 !px-3 !text-[10px] mt-1"
          >
            GET A FREE ESTIMATE
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500 gap-2">
        <div>© {new Date().getFullYear()} {companyInfo.name}. All rights reserved. Founded by {companyInfo.founder}.</div>
        <div>Lahore Residential & Commercial Construction Contractor</div>
      </div>
    </footer>
  );
};

export default Footer;
