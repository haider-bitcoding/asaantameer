import { useRef, useState } from 'react';
import { companyInfo } from '../data/companyData';
import Button from './Button';

const links = [
  ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'],
  ['reviews', 'Reviews'], ['areas', 'Areas'], ['faq', 'FAQ'], ['contact', 'Contact'],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-dark-primary/95 backdrop-blur-md" onKeyDown={handleEscape}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center justify-between gap-4">
          <a href="#hero" className="navbar-wordmark relative block w-28 shrink-0 overflow-hidden rounded sm:w-32" onClick={() => setMenuOpen(false)}>
            <img src="./images/watermark.png" alt="AsaanTameer home" width="600" height="600" className="absolute top-1/2 left-0 w-full -translate-y-[49%]" />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-semibold lg:flex">
            {links.map(([id, label]) => <a className="hover:text-brand-orange" key={id} href={`#${id}`}>{label}</a>)}
          </nav>

          <Button href="#contact" className="hidden! lg:inline-flex!">Free estimate</Button>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="min-h-11 rounded border border-white/25 px-3 text-sm font-semibold text-white lg:hidden"
          >
            {menuOpen ? 'Close menu' : 'Menu'}
          </button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 py-3 lg:hidden">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block rounded px-3 py-2.5 hover:bg-white/10">
              {label}
            </a>
          ))}
          <a href={`tel:${companyInfo.phoneInternational}`} className="block rounded px-3 py-2.5 font-semibold text-white">Call {companyInfo.phone}</a>
        </nav>
      </div>
    </header>
  );
}
