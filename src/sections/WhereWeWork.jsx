import { lahoreAreas, companyInfo } from '../data/companyData';
import Button from '../components/Button';

export default function WhereWeWork() {
  return (
    <section id="areas" className="border-b border-white/10 bg-dark-primary py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-heading text-4xl font-bold text-white uppercase sm:text-5xl">Where we work</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">
            We handle home renovations, installations and commercial fit-outs across Lahore. Call to check availability in your neighbourhood.
          </p>
          <Button href={`tel:${companyInfo.phoneInternational}`} className="mt-6">Call to check your area</Button>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {lahoreAreas.map((area) => (
            <li key={area} className="rounded-lg border border-white/10 bg-dark-surface px-3 py-3 text-sm font-semibold text-slate-200 sm:px-4 sm:text-base">{area}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
