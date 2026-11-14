import React from 'react';
import { lahoreAreas, companyInfo } from '../data/companyData';
import Button from '../components/Button';

const WhereWeWork = () => {
  return (
    <section id="areas" className="bg-dark-primary py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Giant City/Town Names */}
          <div className="lg:col-span-7 space-y-6">
            <div className="dotted-accent text-lg">••••••••</div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight leading-none">
              WHERE WE WORK
            </h2>
            <p className="text-slate-400 text-sm max-w-md">
              Based in Lahore. We execute residential renovations and commercial fit-outs across all primary localities.
            </p>

            <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight space-y-1">
              <div className="flex flex-wrap gap-x-4">
                <span className="hover:text-contractor-red transition">{lahoreAreas[0]}</span>
                <span className="hover:text-contractor-red transition">{lahoreAreas[1]}</span>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <span className="hover:text-contractor-red transition">{lahoreAreas[2]}</span>
                <span className="hover:text-contractor-red transition">{lahoreAreas[3]}</span>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <span className="hover:text-contractor-red transition">{lahoreAreas[4]}</span>
                <span className="hover:text-contractor-red transition">{lahoreAreas[5]}</span>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <span className="hover:text-contractor-red transition">{lahoreAreas[6]}</span>
                <span className="hover:text-contractor-red transition">{lahoreAreas[7]}</span>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <span className="hover:text-contractor-red transition">{lahoreAreas[8]}</span>
                <span className="hover:text-contractor-red transition">{lahoreAreas[9]}</span>
              </div>
            </div>

            <div className="pt-4">
              <span className="text-xs text-slate-400 block mb-2">Don't see your town? Call and ask.</span>
              <Button 
                href={`tel:${companyInfo.phoneRaw}`}
                variant="primary"
              >
                CALL TO CHECK YOUR AREA
              </Button>
            </div>
          </div>

          {/* Right: Map Card Preview */}
          <div className="lg:col-span-5">
            <div className="bg-dark-surface p-6 rounded-lg border border-white/10 shadow-2xl">
              <div className="aspect-square bg-slate-900 rounded border border-white/10 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-4xl mb-3">📍</span>
                <h4 className="font-heading text-xl font-bold text-white">Serving Entire Lahore District</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Free on-site laser measurements within 24 hours of inquiry across all phases and societies.
                </p>
                <span className="inline-block mt-4 px-3 py-1 bg-contractor-red/20 text-contractor-red border border-contractor-red/30 rounded text-xs font-bold font-heading">
                  NO TRAVEL SURCHARGE IN LAHORE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhereWeWork;
