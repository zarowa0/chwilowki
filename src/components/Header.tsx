import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

const NAV_ITEMS = [
  { href: '/#ranking', label: 'Ranking', title: 'Przejdź do zestawienia parametrów pożyczek' },
  { href: '/#faq', label: 'FAQ', title: 'Najczęściej zadawane pytania o pożyczki pozabankowe' },
  { href: '/regulamin', label: 'Regulamin', title: 'Regulamin informacyjny serwisu KosztPożyczek' },
  { href: '/polityka-prywatnosci', label: 'Prywatność', title: 'Polityka prywatności i informacje RODO' },
  { href: '/kontakt', label: 'Kontakt', title: 'Dane kontaktowe i formularz zgłoszeniowy' },
];

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      {/* Cienki pasek motywiczny: czerwień / pomarańcz / zieleń */}
      <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
        <div className="bg-cola" />
        <div className="bg-fanta" />
        <div className="bg-sprite" />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: pojedynczy element słowny */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          title="KosztPożyczek - strona główna zestawienia"
          className="font-display text-lg font-extrabold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-cola transition-colors"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 zwięzłych linków w jednej linii */}
        <nav aria-label="Nawigacja główna" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === currentPath ||
              (item.href === '/#ranking' && currentPath === '/');
            return (
              <a
                key={item.href}
                href={item.href}
                title={item.title}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 py-1 ${
                  isActive
                    ? 'border-cola text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink hover:border-line'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: jedno działanie główne */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#ranking"
            title="Przejdź bezpośrednio do tabeli porównawczej i filtrów"
            onClick={(e) => handleLinkClick(e, '/#ranking')}
            className="hidden sm:inline-flex items-center justify-center bg-cola px-4 py-2 text-xs font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap shrink-0"
          >
            Porównaj oferty
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Zamknij menu nawigacji' : 'Otwórz menu nawigacji'}
            className="inline-flex h-10 w-10 items-center justify-center border border-line bg-white text-ink rounded-[2px] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobilne */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Nawigacja mobilna"
          className="border-t border-line bg-white px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  title={item.title}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="block py-3 text-sm font-medium text-ink hover:text-cola"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/polityka-cookies"
                title="Informacja o plikach cookies i braku banera zgody"
                onClick={(e) => handleLinkClick(e, '/polityka-cookies')}
                className="block py-3 text-sm font-medium text-ink-muted hover:text-cola"
              >
                Polityka cookies
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
