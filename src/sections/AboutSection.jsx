import React from 'react';
import { createWhatsAppLink } from '../data/companyData';
import Button from '../components/Button';

const AboutSection = () => {
  return (
    <section id="about" className="bg-sand text-slate-900 py-20 lg:py-28 border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="dotted-accent text-lg">••••••••</div>
            
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-none text-slate-900">
              LAHORE BASED.<br />
              OWNER SUPERVISED.
            </h2>

            <div className="space-y-4 text-slate-700 text-base leading-relaxed max-w-xl">
              <p>
                AsaanTameer provides practical construction, renovation, fabrication and installation services across Lahore. We bring multiple specialized trades under one name, so the name on the estimate is the name on the work.
              </p>
              <p>
                We keep the quotes honest, the schedule real, and the job site clean. No inflated contractor markups and no vanished workers.
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="space-y-2 py-2 text-sm font-semibold text-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-contractor-red font-bold">✔</span>
                <span>10+ years average worker trade experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-contractor-red font-bold">✔</span>
                <span>Residential villas and commercial fit-outs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-contractor-red font-bold">✔</span>
                <span>Small single-trade jobs welcome</span>
              </div>
            </div>

            <div>
              <Button 
                href={createWhatsAppLink("Hi Akbar Ali, I would like a free estimate and site visit.")}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                GET A FREE ESTIMATE ON WHATSAPP
              </Button>
            </div>
          </div>

          {/* Right Image Block */}
          <div className="lg:col-span-5">
            <div className="bg-white p-3 rounded-lg shadow-xl border border-stone-200">
              <img 
                src="./images/balconies.webp" 
                alt="AsaanTameer Completed Balcony Glass in Lahore" 
                className="w-full h-80 sm:h-96 object-cover rounded"
              />
              <div className="pt-3 px-2 flex justify-between items-center text-xs text-slate-600 font-medium">
                <span>Completed Glass & Balcony Fitting</span>
                <span className="text-contractor-red font-bold">Lahore</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
