import { useState } from 'react';
import { recentWorkItems } from '../data/companyData';
import Button from '../components/Button';

const categories = ['All projects', ...new Set(recentWorkItems.map(({ category }) => category))];

export default function RecentWork() {
  const [category, setCategory] = useState(categories[0]);
  const projects = category === categories[0]
    ? recentWorkItems
    : recentWorkItems.filter((item) => item.category === category);

  return (
    <section id="projects" className="bg-dark-primary py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">Recent work</h2>
            <p className="mt-3 text-slate-300">See completed installations across Lahore.</p>
          </div>
          <Button href="#contact" variant="surface">Discuss your project</Button>
        </div>
        <div role="group" aria-label="Filter projects" className="mt-7 flex flex-wrap gap-2">
          {categories.map((option) => (
            <button key={option} type="button" aria-pressed={option === category} onClick={() => setCategory(option)}
              className="cursor-pointer rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-white/60 aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-slate-950">
              {option}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">{projects.length} {projects.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((item) => (
            <figure key={item.image} className="group overflow-hidden rounded-xl border border-white/10 bg-dark-surface">
              <div className="overflow-hidden">
                <img src={item.image} alt={item.title} loading="lazy" decoding="async"
                  className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
              </div>
              <figcaption className="p-5">
                <span className="text-sm font-medium text-orange-200">{item.location}</span>
                <h3 className="mt-1 font-heading text-xl font-semibold text-white">{item.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
