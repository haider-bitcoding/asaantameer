import React from "react";
import { companyInfo, createWhatsAppLink } from "../data/companyData";
import Button from "../components/Button";

const TalkToFounder = () => {
  return (
    <section className="bg-dark-primary py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-dark-surface border border-white/15 rounded-lg p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Founder Image / Avatar */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-lg overflow-hidden border-2 border-contractor-red shadow-lg bg-dark-card flex items-center justify-center">
                <img
                  src="./images/logo.webp"
                  alt="Akbar Ali - Founder of AsaanTameer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 text-center lg:text-left">
                <span className="font-heading text-white text-base font-bold block">
                  {companyInfo.founder}
                </span>
                <span className="text-xs text-slate-400">
                  Founder & Managing Director
                </span>
              </div>
            </div>

            {/* Direct Pitch */}
            <div className="lg:col-span-8 space-y-4">
              <div className="dotted-accent text-lg">••••••••</div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                TALK TO THE FOUNDER.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {companyInfo.founder} founded AsaanTameer to make construction
                and improvement work simpler for Lahore residents. Call him,
                tell him what you want done in your home or commercial space,
                and get a straight answer without exaggerated contractor
                promises.
              </p>
              <p className="text-xs text-slate-400 font-medium">
                All on-site laser measurements and technical inspections are
                handled by full-time Site Supervisor{" "}
                <strong className="text-white">{companyInfo.supervisor}</strong>
                .
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href={`tel:${companyInfo.phoneRaw}`} variant="primary">
                  CALL {companyInfo.phone}
                </Button>
                <Button
                  href={createWhatsAppLink(
                    "Hi Akbar Ali, I want to discuss a project in Lahore.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                >
                  WHATSAPP US DIRECTLY
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TalkToFounder;
