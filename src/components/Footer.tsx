import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-ink bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              title="KosztPożyczek - powrót na stronę główną"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-300">
              Serwis ma wyłącznie charakter informacyjny i poglądowy. Nie udziela pożyczek,
              nie pośredniczy w zawieraniu umów kredytowych i nie stanowi doradztwa finansowego.
              Ostateczne parametry zobowiązania określa zawsze zewnętrzny pożyczkodawca.
            </p>
            <p className="mt-3 text-xs text-neutral-400">
              Ostrzeżenie: zaciąganie krótkoterminowych pożyczek pozabankowych wiąże się z ryzykiem
              wysokich kosztów w przypadku nieterminowej spłaty.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-neutral-400">Sekcje serwisu</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/#ranking"
                  onClick={(e) => handleLink(e, '/#ranking')}
                  title="Zestawienie parametrów pożyczek pozabankowych"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Zestawienie ofert
                </a>
              </li>
              <li>
                <a
                  href="/#koszty"
                  onClick={(e) => handleLink(e, '/#koszty')}
                  title="Porównanie potwierdzonych kosztów 0% i po utracie promocji"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Koszty i opóźnienia
                </a>
              </li>
              <li>
                <a
                  href="/#posrednicy"
                  onClick={(e) => handleLink(e, '/#posrednicy')}
                  title="Lista 8 pośredników i agregatorów"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Pośrednicy (8)
                </a>
              </li>
              <li>
                <a
                  href="/#wykluczone"
                  onClick={(e) => handleLink(e, '/#wykluczone')}
                  title="Lista pozycji wykluczonych z rankingu 0%"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Wykluczone (8)
                </a>
              </li>
              <li>
                <a
                  href="/#metodyka"
                  onClick={(e) => handleLink(e, '/#metodyka')}
                  title="Metodyka porównania i rozbieżności regulaminów"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Metodyka i źródła
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLink(e, '/#faq')}
                  title="Odpowiedzi na najczęstsze pytania (FAQ)"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Pytania i odpowiedzi (FAQ)
                </a>
              </li>
              <li>
                <a
                  href="/#faq-marek"
                  onClick={(e) => handleLink(e, '/#faq-marek')}
                  title="Osobne FAQ dla 11 firm pożyczkowych (110 pytań)"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  FAQ marek (11 firm)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-neutral-400">Dokumenty prawne</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/regulamin"
                  onClick={(e) => handleLink(e, '/regulamin')}
                  title="Regulamin korzystania z serwisu informacyjnego"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Regulamin
                </a>
              </li>
              <li>
                <a
                  href="/polityka-prywatnosci"
                  onClick={(e) => handleLink(e, '/polityka-prywatnosci')}
                  title="Polityka prywatności i dane administratora RODO"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a
                  href="/polityka-cookies"
                  onClick={(e) => handleLink(e, '/polityka-cookies')}
                  title="Polityka cookies - brak śledzenia i banera zgody"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Polityka cookies
                </a>
              </li>
              <li>
                <a
                  href="/kontakt"
                  onClick={(e) => handleLink(e, '/kontakt')}
                  title="Strona kontaktowa i dane właściciela serwisu"
                  className="text-neutral-200 hover:text-white hover:underline"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Aktualizacja zestawienia: {SITE_CONFIG.lastUpdated}
          </p>
          <p>Linki oznaczone jako "sponsored" są linkami partnerskimi.</p>
        </div>
      </div>

      {/* Dolny pasek motywiczny */}
      <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
        <div className="bg-sprite" />
        <div className="bg-fanta" />
        <div className="bg-cola" />
      </div>
    </footer>
  );
}
