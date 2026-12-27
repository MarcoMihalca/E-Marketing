import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../data/campaign';
import { CloseIcon, MenuIcon } from './Icons';

const NAV_LINKS = [
  { href: '#hardware', label: 'Hardware' },
  { href: '#jocuri', label: 'Jocuri' },
  { href: '#parteneri', label: 'Parteneri' },
  { href: '#sondaj', label: 'Sondaj' },
  { href: '#comunitate', label: 'Comunitate' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#232A38] bg-[#0A0C10]/92 backdrop-blur-md">
      <a
        href="#continut-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#0050FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Sari la conținutul principal
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-[#F4F5F8] transition-opacity hover:opacity-85"
          aria-label="PlayStation Vita — Înapoi sus"
        >
          <img
            src={assetUrl('images/ps-vita-logo.svg')}
            alt=""
            width={180}
            height={52}
            className="h-5 w-auto brightness-0 invert sm:h-6"
          />
        </a>

        <nav aria-label="Navigare principală" className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#C8D0E0] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#parteneri"
            className="rounded-md bg-[#0050FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0040CC]"
          >
            Unde cumperi
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="meniu-mobil"
          aria-label={menuOpen ? 'Închide meniul' : 'Deschide meniul'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232A38] text-[#F4F5F8] transition-colors hover:border-[#0050FF] md:hidden"
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="meniu-mobil"
          aria-label="Navigare mobilă"
          className="border-t border-[#232A38] bg-[#0A0C10] px-5 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-[#E4E8F1] hover:bg-[#131720]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#parteneri"
                onClick={() => setMenuOpen(false)}
                className="block rounded-md bg-[#0050FF] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#0040CC]"
              >
                Unde cumperi
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
