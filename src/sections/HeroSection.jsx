import React, { useState } from 'react';
import { companyInfo, createWhatsAppLink } from '../data/companyData';
import Button from '../components/Button';

const HeroSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Aluminium Windows & Doors'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi Akbar Ali / AsaanTameer!\n\nMy name is ${formData.name.trim()} (${formData.phone.trim()}).\nI need a free estimate & site visit for: ${formData.service} in Lahore.\n\nPlease let me know your availability.`;
    window.location.href = createWhatsAppLink(msg);
  };

  return (
    <section id="hero" className="relative bg-dark-primary text-white pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-white/10 overflow-hidden">
      {/* Subtle technical background grid */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="dotted-accent text-lg mb-3">••••••••</div>
          
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] text-white tracking-tight mb-6">
            PRACTICAL WORK.<br />
            DONE RIGHT.<br />
            ON TIME.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
            Renovation or glass, custom kitchen or full fabrication. AsaanTameer gives you a straight quote, on-site supervision, and an experienced crew that actually shows up. Founded by {companyInfo.founder}. Serving all Lahore.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Button 
              href={createWhatsAppLink("Hi AsaanTameer, I would like to get a free estimate in Lahore.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="primaryLarge"
            >
              GET A FREE ESTIMATE
            </Button>
            <Button 
              href={createWhatsAppLink("Hello AsaanTameer, I want to discuss a project in Lahore.")}
              target="_blank"
              rel="noopener noreferrer"
              variant="surface"
              className="flex items-center gap-2"
            >
              <span>💬 {companyInfo.phone}</span>
            </Button>
          </div>
        </div>

        {/* Quick Lead Form Bar */}
        <div className="bg-dark-surface/90 border border-white/15 p-6 rounded-lg backdrop-blur-md shadow-2xl max-w-4xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-3">
              <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Full name</label>
              <input 
                type="text" 
                placeholder="Akbar Khan" 
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-dark-primary border border-white/15 text-white px-3.5 py-2.5 rounded text-xs focus:outline-none focus:border-contractor-red"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Phone / WhatsApp</label>
              <input 
                type="text" 
                placeholder="0300 1234567" 
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-dark-primary border border-white/15 text-white px-3.5 py-2.5 rounded text-xs focus:outline-none focus:border-contractor-red"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">What do you need?</label>
              <select 
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full bg-dark-primary border border-white/15 text-white px-3.5 py-2.5 rounded text-xs focus:outline-none focus:border-contractor-red"
              >
                <option value="Aluminium Windows & Doors">Aluminium Windows</option>
                <option value="Glass Shower Cabin">Shower Enclosure</option>
                <option value="Modular Kitchen & Woodwork">Kitchen Cabinets</option>
                <option value="Stainless Steel Railings">SS Railings</option>
                <option value="Fiberglass Parking Shed">Parking Shed</option>
                <option value="PVC Wall Cladding & Paint">PVC Panels / Paint</option>
                <option value="Full Home Renovation">Full Renovation</option>
                <option value="Window Blinds">Window Blinds</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button 
                type="submit" 
                className="w-full bg-contractor-red hover-bg-contractor-red text-white font-heading text-xs tracking-wider font-bold py-3 px-4 rounded transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>SEND TO WHATSAPP</span> <span>➔</span>
              </button>
            </div>
          </form>
          <p className="text-[11px] text-slate-400 mt-3 flex flex-wrap items-center gap-2">
            <span>Free estimates.</span>
            <span>•</span>
            <span>Small jobs welcome.</span>
            <span>•</span>
            <span>Clicks immediately open WhatsApp with pre-filled details.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
