import { SITE_CONFIG } from '../data/siteConfig';

interface LegalPageProps {
  onNavigate: (href: string) => void;
}

export function CookiesPage({ onNavigate }: LegalPageProps) {
  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <article className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={handleBack}
          title="Wróć na stronę główną zestawienia"
          className="text-xs font-bold text-cola hover:underline"
        >
          ← Powrót do zestawienia
        </a>

        <header className="mt-4 border-b border-ink pb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Polityka cookies
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Ostatnia aktualizacja: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink">
          <div className="border border-sprite/50 bg-paper p-5 rounded-[2px]">
            <h2 className="font-display text-lg font-bold text-ink">
              Baner zgody na pliki cookies nie jest wymagany
            </h2>
            <p className="mt-2 text-ink-muted">
              Serwis <strong className="font-semibold text-ink">{SITE_CONFIG.brandName}</strong>{' '}
              <strong className="font-semibold text-sprite-dark">
                nie zapisuje analitycznych, reklamowych ani śledzących plików cookies
              </strong>{' '}
              w przeglądarce użytkownika, nie używa pikseli marketingowych ani narzędzi do
              profilowania zachowań. Z tego względu wyświetlanie banera zgody na pliki cookies
              nie jest obecnie wymagane przepisami prawa.
            </p>
          </div>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Jakie dane techniczne są wykorzystywane?
            </h2>
            <p className="mt-2 text-ink-muted">
              Filtrowanie oraz sortowanie zestawienia działają wyłącznie w pamięci bieżącej karty
              przeglądarki i nie zapisują trwałych identyfikatorów użytkownika na urządzeniu
              końcowym. Do poprawnego działania strony nie są stosowane skrypty śledzące
              podmiotów trzecich.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              2. Zewnętrzne strony po kliknięciu linku partnerskiego
            </h2>
            <p className="mt-2 text-ink-muted">
              Kliknięcie przycisku "Strona pożyczki" przenosi użytkownika poza serwis{' '}
              {SITE_CONFIG.brandName} - do witryny zewnętrznej instytucji pożyczkowej lub sieci
              afiliacyjnej. Strony docelowe mogą stosować własne pliki cookies i mechanizmy
              analityczne. Ich zasady opisane są w politykach prywatności oraz cookies tych
              podmiotów.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              3. Zmiany w przyszłości i ustawienia przeglądarki
            </h2>
            <p className="mt-2 text-ink-muted">
              Jeżeli w przyszłości administrator uruchomi narzędzia analityczne lub reklamowe
              wymagające zapisywania plików cookies innych niż ściśle niezbędne, niniejszy
              dokument zostanie zaktualizowany, a w serwisie wdrożony zostanie odpowiedni
              mechanizm wyrażania i wycofywania zgody.
            </p>
            <p className="mt-2 text-ink-muted">
              Niezależnie od powyższego użytkownik może w każdej chwili samodzielnie zarządzać
              plikami cookies w ustawieniach swojej przeglądarki internetowej (Chrome, Firefox,
              Safari, Edge).
            </p>
          </section>

          <section className="border-t border-line pt-6 text-xs text-ink-muted">
            W sprawach dotyczących niniejszej informacji można kontaktować się pod adresem:{' '}
            <span className="font-medium text-ink">{SITE_CONFIG.owner.email}</span>.
          </section>
        </div>
      </div>
    </article>
  );
}
