import React from 'react';
import { processSteps, createWhatsAppLink } from '../data/companyData';
import Button from '../components/Button';

const HowItWorks = () => {
  return (
    <section className="bg-dark-surface py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image */}
          <div className="lg:col-span-5">
            <div className="bg-dark-primary p-3 rounded-lg border border-white/10 shadow-2xl">
              <img 
                src="./images/aluminium-window.webp" 
                alt="On-site Measurement and Fitting" 
                className="w-full h-80 sm:h-96 object-cover rounded"
              />
              <div className="p-3 text-xs text-slate-400">
                On-site precision measurement & quality check by AsaanTameer supervisor.
              </div>
            </div>
          </div>

          {/* Right 5-Step List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="dotted-accent text-lg">••••••••</div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-none">
              HOW IT WORKS
            </h2>

            <div className="space-y-4 pt-2">
              {processSteps.map((p) => (
                <div key={p.step} className="flex items-start gap-4">
                  <span className="font-heading text-2xl font-bold text-contractor-red">{p.step}</span>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-white">{p.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button 
                href={createWhatsAppLink("Hi AsaanTameer, I want to schedule a laser measurement visit.")}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                START WITH A FREE ESTIMATE ON WHATSAPP
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
