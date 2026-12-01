import { companyInfo, createWhatsAppLink, servicesData } from '../data/companyData';

const services = [
  ...servicesData.map(({ title }) => title),
  'Glass Shower Enclosure', 'Aluminium Windows & Doors', 'Custom Kitchen & Woodwork',
  'Stainless Steel Railings', 'Fiberglass Shed', 'PVC Wall Panels & Finishes',
  'Full Renovation', 'Window Blinds', 'Commercial Fit-out', 'Other',
];

const inputStyle = 'w-full rounded-md border border-stone-400 bg-white px-4 py-3 text-base text-slate-900';

export default function ContactSection({ service, onSelectService }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const notes = data.get('notes').trim();
    const lines = [
      'Hello AsaanTameer, I’d like a free estimate.',
      '',
      `Name: ${data.get('name').trim()}`,
      `Phone: ${data.get('phone').trim()}`,
      `Service: ${data.get('service')}`,
      `Area in Lahore: ${data.get('area').trim()}`,
    ];
    if (notes) lines.push(`Project details: ${notes}`);
    lines.push('', `Could you let me know when ${companyInfo.supervisor} can arrange a site visit?`);
    window.location.assign(createWhatsAppLink(lines.join('\n')));
  }

  return (
    <section id="contact" className="bg-dark-primary py-16 lg:py-24" tabIndex={-1}>
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:px-8">
        <div>
          <h2 className="font-heading text-4xl font-bold text-white uppercase sm:text-5xl">Tell us about your project</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">Share what you need, and we’ll discuss a free estimate and arrange a site visit in Lahore.</p>
          <ul className="mt-6 space-y-3">
            <li><a className="font-semibold text-white hover:underline" href={`tel:${companyInfo.phoneInternational}`}>Call {companyInfo.phone}</a></li>
            <li><a className="font-semibold text-white hover:underline" href={createWhatsAppLink('Hello AsaanTameer, I would like to discuss a project.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
            <li><a className="break-all hover:underline" href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></li>
            <li>{companyInfo.location}</li>
          </ul>
        </div>
        <form onSubmit={handleSubmit} aria-describedby="whatsapp-instructions" className="space-y-5 rounded-xl border border-stone-300 bg-sand p-5 text-slate-900 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              Full name
              <input className={inputStyle} name="name" autoComplete="name" required maxLength={100} pattern={String.raw`.*\S.*`} />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Phone / WhatsApp number
              <input className={inputStyle} name="phone" type="tel" autoComplete="tel" required maxLength={30} pattern={String.raw`\+?(?:[0-9][\s.\(\)\-]*){7,15}`} title="Enter 7 to 15 digits. Spaces and common phone punctuation are allowed." />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Service
              <select name="service" className={inputStyle} value={service} onChange={(event) => onSelectService(event.target.value)} required>
                <option value="" disabled>Choose a service</option>
                {services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Area in Lahore
              <input className={inputStyle} name="area" placeholder="e.g. DHA Phase 6" required maxLength={100} pattern={String.raw`.*\S.*`} />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-semibold">
            Project details (optional)
            <textarea className={inputStyle} name="notes" rows={3} maxLength={600} placeholder="Dimensions, materials or preferred timing" />
          </label>
          <button type="submit" className="hover:bg-brand-orange-hover w-full cursor-pointer rounded-md bg-brand-orange px-5 py-3.5 text-base font-bold text-dark-primary transition">
            Continue to WhatsApp
          </button>
          <p id="whatsapp-instructions" className="text-sm text-slate-700">WhatsApp opens with your details. Review the message and tap Send there.</p>
        </form>
      </div>
    </section>
  );
}
