import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TalkToFounder from './sections/TalkToFounder';
import ServicesSection from './sections/ServicesSection';
import HowItWorks from './sections/HowItWorks';
import RecentWork from './sections/RecentWork';
import ReviewsSection from './sections/ReviewsSection';
import WhereWeWork from './sections/WhereWeWork';
import FaqSection from './sections/FaqSection';
import ContactSection from './sections/ContactSection';

function App() {
  const [service, setService] = useState('');

  return (
    <div className="bg-dark-primary text-slate-300 font-body antialiased selection:bg-brand-orange selection:text-dark-primary min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:p-3 focus:text-slate-900">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ServicesSection onSelectService={setService} />
        <RecentWork />
        <AboutSection />
        <HowItWorks />
        <TalkToFounder />
        <ReviewsSection />
        <WhereWeWork />
        <FaqSection />
        <ContactSection service={service} onSelectService={setService} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
