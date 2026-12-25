import { useCallback, useEffect, useState } from 'react';
import {
  CATALOG_META,
  EXCLUDED_ENTRIES,
  INTERMEDIARIES,
  VERIFIED_OFFERS,
  VERIFIED_SOURCES,
} from './data/catalog';
import { SITE_CONFIG } from './data/siteConfig';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { RankingSection } from './components/RankingSection';
import { CostComparison } from './components/CostComparison';
import { ReferenceSections } from './components/ReferenceSections';
import { FaqSection } from './components/FaqSection';
import { BrandFaqSection } from './components/BrandFaqSection';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { CookiesPage } from './pages/CookiesPage';
import { ContactPage } from './pages/ContactPage';
import { normalizePathname, parseFaqHash } from './utils/catalog';

const ROUTE_TITLES: Record<string, string> = {
  '/': `Darmowe chwilówki 0% - porównanie 12 ofert | ${SITE_CONFIG.brandName}`,
  '/regulamin': `Regulamin serwisu - ${SITE_CONFIG.brandName}`,
  '/polityka-prywatnosci': `Polityka prywatności (RODO) - ${SITE_CONFIG.brandName}`,
  '/polityka-cookies': `Polityka cookies - ${SITE_CONFIG.brandName}`,
  '/kontakt': `Kontakt - ${SITE_CONFIG.brandName}`,
};

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : normalizePathname(window.location.pathname),
  );

  const navigate = useCallback((href: string) => {
    const [rawPath, rawHash] = href.split('#');
    const nextPath = normalizePathname(rawPath || '/');
    const nextHash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${nextPath}${nextHash}`;

    window.history.pushState(null, '', fullUrl);
    setPathname(nextPath);

    if (nextHash) {
      requestAnimationFrame(() => {
        const elId = nextHash.slice(1);
        const el = document.getElementById(elId);
        if (el) {
          if (el instanceof HTMLDetailsElement) {
            el.open = true;
          }
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      const faqId = parseFaqHash(window.location.hash);
      if (faqId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(faqId);
          if (el instanceof HTMLDetailsElement) {
            el.open = true;
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <a
        href="#main-content"
        title="Pomiń nawigację i przejdź do głównej treści"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Przejdź do treści głównej
      </a>

      <Header currentPath={pathname} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {pathname === '/regulamin' && <TermsPage onNavigate={navigate} />}
        {pathname === '/polityka-prywatnosci' && <PrivacyPage onNavigate={navigate} />}
        {pathname === '/polityka-cookies' && <CookiesPage onNavigate={navigate} />}
        {pathname === '/kontakt' && <ContactPage onNavigate={navigate} />}
        {pathname !== '/regulamin' &&
          pathname !== '/polityka-prywatnosci' &&
          pathname !== '/polityka-cookies' &&
          pathname !== '/kontakt' && (
            <>
              <Hero
                offersCount={VERIFIED_OFFERS.length}
                intermediariesCount={INTERMEDIARIES.length}
                excludedCount={EXCLUDED_ENTRIES.length}
                sourcesCount={VERIFIED_SOURCES.length}
                onNavigate={navigate}
              />
              <RankingSection offers={VERIFIED_OFFERS} onNavigate={navigate} />
              <CostComparison offers={VERIFIED_OFFERS} />
              <ReferenceSections />
              <FaqSection />
              <BrandFaqSection />
            </>
          )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
