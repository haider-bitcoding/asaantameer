import React from 'react';
import { reviewsData, companyInfo } from '../data/companyData';

const ReviewsSection = () => {
  return (
    <section id="reviews" className="bg-sand text-slate-900 py-20 lg:py-28 border-b border-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="dotted-accent text-lg mb-2">••••••••</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            WHAT CUSTOMERS SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Big Review Callout */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-heading text-4xl font-bold text-slate-900">{companyInfo.stats.rating}</span>
              <div className="text-contractor-red text-lg font-bold">★★★★★</div>
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider pl-2 border-l border-slate-400">Verified Lahore Clients</span>
            </div>

            <blockquote className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              “Did quality work without an over-inflated estimate. He’s the contractor I’ll call whenever we need anything done in our house.”
            </blockquote>
            <p className="text-xs text-slate-600 font-semibold">— Kamran R., DHA Phase 6, Lahore</p>
          </div>

          {/* Review Snips */}
          <div className="lg:col-span-6 space-y-4">
            {reviewsData.map((rev, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-stone-200 shadow-sm">
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  “{rev.text}”
                </p>
                <span className="text-[11px] font-bold text-slate-900 block mt-2">— {rev.author}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
