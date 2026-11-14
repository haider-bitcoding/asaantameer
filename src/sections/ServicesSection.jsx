import React from 'react';
import { servicesData, createWhatsAppLink } from '../data/companyData';
import Button from '../components/Button';

const ServicesSection = () => {
  return (
    <section id="services" className="bg-dark-primary py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div className="dotted-accent text-lg mb-2">••••••••</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
            WHAT WE DO
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">Clear scopes. Experienced trades. Left clean.</p>
        </div>

        {/* 6 Service Numbered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((svc) => (
            <div 
              key={svc.id}
              className="bg-dark-surface border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition"
            >
              <div>
                <span className="font-heading text-4xl sm:text-5xl font-bold text-contractor-red block mb-3">{svc.num}</span>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {svc.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <a 
                  href={createWhatsAppLink(svc.inquiryMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase font-bold text-slate-300 hover:text-contractor-red flex items-center gap-1 transition"
                >
                  <span>Ask about this on WhatsApp</span> <span>➔</span>
                </a>
                <span className="text-[10px] uppercase text-slate-500 font-semibold">{svc.tag}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            href={createWhatsAppLink("Hi AsaanTameer, I want to get a free estimate for construction work.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            GET A FREE ESTIMATE ON WHATSAPP
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
