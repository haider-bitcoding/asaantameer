import { servicesData } from '../data/companyData';

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="border-b border-stone-200 bg-sand py-16 text-slate-950 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-4xl font-bold sm:text-5xl">Construction &amp; renovation services</h2>
        <p className="mt-3 max-w-2xl text-slate-700">Book a single installation or discuss a larger renovation with our team.</p>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => (
            <article key={service.id} className="flex flex-col rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-heading text-2xl font-semibold">{service.title}</h3>
              <p className="mt-3 mb-5 flex-1 leading-relaxed text-slate-700">{service.description}</p>
              <a href="#contact" onClick={() => onSelectService(service.title)}
                className="border-t border-stone-200 pt-4 text-sm font-bold text-brand-ink hover:underline"
                aria-label={`Request an estimate for ${service.title}`}>
                Request an estimate
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
