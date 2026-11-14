import React, { useState } from 'react';
import { faqData, companyInfo } from '../data/companyData';
import Button from '../components/Button';

const FaqSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="bg-dark-surface py-20 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div className="dotted-accent text-lg mb-2">••••••••</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.map((item) => (
            <div key={item.id} className="border-b border-white/10 pb-4">
              <button 
                onClick={() => toggleFaq(item.id)}
                className="w-full text-left flex justify-between items-center py-2 text-sm sm:text-base font-bold text-white hover:text-contractor-red transition cursor-pointer"
              >
                <span>{item.q}</span>
                <span className="text-contractor-red font-bold text-xl">
                  {openId === item.id ? '−' : '+'}
                </span>
              </button>
              {openId === item.id && (
                <div className="text-xs sm:text-sm text-slate-400 pt-2 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Button 
            href={`tel:${companyInfo.phoneRaw}`}
            variant="call"
          >
            STILL HAVE A QUESTION? CALL US
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
