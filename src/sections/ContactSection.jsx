import React, { useState } from 'react';
import { companyInfo, createWhatsAppLink } from '../data/companyData';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Glass Shower Enclosure',
    area: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello AsaanTameer!\n\n` +
      `• Name: ${formData.name.trim()}\n` +
      `• Phone: ${formData.phone.trim()}\n` +
      `• Service: ${formData.service}\n` +
      `• Lahore Area: ${formData.area.trim()}\n` +
      (formData.notes.trim() ? `• Project Details: ${formData.notes.trim()}\n` : '') +
      `\nPlease let me know when Supervisor ${companyInfo.supervisor} can arrange the site measurement.`;
    window.location.href = createWhatsAppLink(msg);
  };

  return (
    <section id="contact" className="bg-dark-primary py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="dotted-accent text-lg">••••••••</div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-none">
              TELL US ABOUT<br />YOUR PROJECT.
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Send the form or message directly on WhatsApp. We will get back to you immediately about a free estimate and site visit.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="text-contractor-red font-bold">📞</span>
                <a href={`tel:${companyInfo.phoneRaw}`} className="text-white hover:text-contractor-red font-semibold">{companyInfo.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-contractor-red font-bold">💬</span>
                <a 
                  href={createWhatsAppLink("Hello AsaanTameer, I want to discuss a project.")}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-contractor-red font-semibold"
                >
                  WhatsApp: {companyInfo.phoneRaw}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-contractor-red font-bold">✉️</span>
                <a href={`mailto:${companyInfo.email}`} className="text-slate-300 hover:text-white">{companyInfo.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-contractor-red font-bold">📍</span>
                <span className="text-slate-300">{companyInfo.location}</span>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">Follow Our Active Work:</span>
              <div className="flex items-center gap-3">
                <a 
                  href={companyInfo.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-dark-surface hover:bg-slate-800 border border-white/15 text-xs text-white font-semibold flex items-center gap-2 transition"
                >
                  <svg className="w-4 h-4 fill-current text-pink-500" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  <span>@asaantameerofficial</span>
                </a>
                <a 
                  href={companyInfo.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded bg-dark-surface hover:bg-slate-800 border border-white/15 text-xs text-white font-semibold flex items-center gap-2 transition"
                >
                  <svg className="w-4 h-4 fill-current text-blue-500" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.6 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z"/></svg>
                  <span>Facebook Page</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Sand Form Box */}
          <div className="lg:col-span-7">
            <div className="bg-sand text-slate-900 p-8 sm:p-10 rounded-lg shadow-2xl border border-stone-300">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase font-bold text-slate-700 tracking-wider mb-1">Full name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-stone-300 px-4 py-3 rounded text-sm text-slate-900 focus:outline-none focus:border-contractor-red"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-slate-700 tracking-wider mb-1">Best phone / WhatsApp number</label>
                  <input 
                    type="text" 
                    placeholder="0322 000 0000" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-stone-300 px-4 py-3 rounded text-sm text-slate-900 focus:outline-none focus:border-contractor-red"
                  />
                  <span className="text-[11px] text-slate-500 block mt-1">Please enter a phone number where we can reach you. We only use it to discuss your project.</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-slate-700 tracking-wider mb-1">What do you need?</label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-white border border-stone-300 px-4 py-3 rounded text-sm text-slate-900 focus:outline-none focus:border-contractor-red"
                    >
                      <option value="Glass Shower Enclosure">Glass Shower Enclosure</option>
                      <option value="Aluminium Windows & Doors">Aluminium Windows & Doors</option>
                      <option value="Custom Modular Kitchen">Modular Kitchen</option>
                      <option value="Stainless Steel Railings">Stainless Steel Railings</option>
                      <option value="Fiberglass Parking Shed">Fiberglass Shed</option>
                      <option value="PVC Panels & Wallpapers">PVC Wall Panels / Wallpaper</option>
                      <option value="Full Home Renovation">Full Renovation</option>
                      <option value="Window Blinds">Window Blinds</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-slate-700 tracking-wider mb-1">Area in Lahore</label>
                    <input 
                      type="text" 
                      placeholder="e.g. DHA Phase 6" 
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full bg-white border border-stone-300 px-4 py-3 rounded text-sm text-slate-900 focus:outline-none focus:border-contractor-red"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-slate-700 tracking-wider mb-1">Anything we should know? (Optional)</label>
                  <textarea 
                    rows="3" 
                    placeholder="Tell us about room dimensions, desired finish, or scheduling requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-white border border-stone-300 px-4 py-3 rounded text-sm text-slate-900 focus:outline-none focus:border-contractor-red"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-contractor-red hover-bg-contractor-red text-white font-heading text-sm uppercase tracking-wider font-bold py-4 px-6 rounded transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>SEND MY REQUEST ON WHATSAPP</span> <span>➔</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  Thanks. Your request connects directly to our site management on WhatsApp for instant confirmation.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
