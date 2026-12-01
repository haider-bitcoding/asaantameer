import Button from '../components/Button';
import { companyInfo } from '../data/companyData';

export default function HeroSection() {
  return (
    <section id="hero" className="hero-background py-12 text-white sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-8">
        <div>
          <p className="mb-4 text-sm font-bold tracking-wider text-orange-200 uppercase">Residential & commercial in Lahore</p>
          <h1 className="font-heading text-[clamp(2.8rem,6vw,6rem)] leading-[1.03] font-bold tracking-tight">
            Renovation &amp; custom fabrication
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            From aluminium windows and glass shower enclosures to custom kitchens and steel railings, AsaanTameer measures, supplies and installs across Lahore.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#contact" variant="primaryLarge">Get a free estimate</Button>
            <Button href={`tel:${companyInfo.phoneInternational}`} variant="surface">Call {companyInfo.phone}</Button>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-2xl border border-white/15 bg-dark-card shadow-2xl shadow-black/25">
          <img src="./images/shower-cabin-hero.webp" alt="Frameless glass shower enclosure with chrome fittings" width="1024" height="1024" fetchPriority="high" className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-5 pt-10 pb-4 text-sm font-semibold text-white">
            Frameless glass shower enclosures
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
