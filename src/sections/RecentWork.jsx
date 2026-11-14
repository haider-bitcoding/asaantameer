import React from 'react';
import { recentWorkItems, createWhatsAppLink } from '../data/companyData';
import Button from '../components/Button';

const RecentWork = () => {
  return (
    <section id="projects" className="bg-dark-primary py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="dotted-accent text-lg mb-2">••••••••</div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
            RECENT WORK
          </h2>
          <p className="text-slate-400 text-sm mt-1">Real completed jobs and fabrication across Lahore.</p>
        </div>

        {/* 6 Real Photo Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentWorkItems.map((item, idx) => (
            <div 
              key={idx}
              className="group relative rounded-lg overflow-hidden bg-dark-card border border-white/10 aspect-video"
            >
              <img 
                src={item.image} 
                alt={`${item.title} - ${item.location}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-primary/95 via-dark-primary/30 to-transparent flex items-end p-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-contractor-red block">{item.category}</span>
                  <h4 className="font-heading text-base font-bold text-white">{item.title}</h4>
                  <span className="text-[11px] text-slate-400 font-medium">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            href={createWhatsAppLink("Hi AsaanTameer, I saw your recent work and want to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="surface"
            className="!py-3.5 !px-6 !text-xs"
          >
            DISCUSS YOUR PROJECT SCOPE ON WHATSAPP
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
