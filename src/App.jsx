import React from 'react';
import Navbar from './components/Navbar';
import RedBanner from './components/RedBanner';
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
  return (
    <div className="bg-dark-primary text-slate-300 font-body antialiased selection:bg-red-700 selection:text-white min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <RedBanner />
        <AboutSection />
        <TalkToFounder />
        <ServicesSection />
        <HowItWorks />
        <RecentWork />
        <ReviewsSection />
        <WhereWeWork />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
