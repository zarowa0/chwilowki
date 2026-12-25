import { SITE_CONFIG } from '../data/siteConfig';

interface LegalPageProps {
  onNavigate: (href: string) => void;
}

export function TermsPage({ onNavigate }: LegalPageProps) {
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
            Regulamin serwisu
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Obowiązuje od: {SITE_CONFIG.effectiveDate} · Ostatnia aktualizacja: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Postanowienia ogólne
            </h2>
            <p className="mt-2 text-ink-muted">
              Niniejszy regulamin określa zasady korzystania z serwisu internetowego{' '}
              <strong className="font-semibold text-ink">{SITE_CONFIG.brandName}</strong>{' '}
              działającego pod adresem{' '}
              <span className="font-mono text-xs text-ink">{SITE_CONFIG.domain}</span>.
              Właścicielem i operatorem serwisu jest{' '}
              <span className="bg-paper px-1 font-medium text-ink">
                {SITE_CONFIG.owner.legalName}
              </span>
              , adres: {SITE_CONFIG.owner.street}, {SITE_CONFIG.owner.city}, e-mail:{' '}
              {SITE_CONFIG.owner.email}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              2. Charakter serwisu i produkty prezentowane w zestawieniu
            </h2>
            <p className="mt-2 text-ink-muted">
              Serwis prezentuje zestawienie informacyjne dotyczące{' '}
              <strong className="font-semibold text-ink">
                pozabankowych pożyczek krótkoterminowych (tzw. chwilówek)
              </strong>{' '}
              udzielanych przez zewnętrzne instytucje pożyczkowe. W zestawieniu omawiane są
              podstawowe parametry tych produktów, takie jak orientacyjna kwota pierwszej
              i kolejnej pożyczki, okres spłaty, przykładowe RRSO, minimalny wiek wnioskodawcy,
              dostępność wypłat w weekendy oraz stosowane metody weryfikacji tożsamości.
            </p>
            <p className="mt-2 text-ink-muted">
              Administrator serwisu nie jest bankiem, instytucją pożyczkową, pośrednikiem
              kredytowym ani doradcą finansowym. Nie zawiera umów pożyczek, nie przyjmuje
              wniosków kredytowych i nie dokonuje oceny zdolności kredytowej użytkowników.
              Wszelkie treści mają charakter wyłącznie informacyjny i nie stanowią oferty
              handlowej w rozumieniu Kodeksu cywilnego ani indywidualnej rekomendacji.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              3. Linki partnerskie (sponsored) i przekierowania zewnętrzne
            </h2>
            <p className="mt-2 text-ink-muted">
              Przy pozycjach prezentowanych w rankingu znajdują się przyciski "Strona pożyczki"
              prowadzące do zewnętrznych witryn pożyczkodawców lub partnerów afiliacyjnych.
              Linki te mogą być linkami partnerskimi oznaczonymi atrybutem{' '}
              <code className="font-mono text-xs text-ink">rel="sponsored nofollow"</code>.
              Przejście przez taki link nie wiąże się z dodatkowymi opłatami po stronie
              użytkownika, lecz może skutkować otrzymaniem wynagrodzenia prowizyjnego przez
              administratora serwisu.
            </p>
            <p className="mt-2 text-ink-muted">
              Kolejność pozycji w zestawieniu nie stanowi rekomendacji. Przed zawarciem umowy
              pożyczki krótkoterminowej użytkownik zobowiązany jest samodzielnie zapoznać się
              z aktualnymi warunkami, tabelą opłat, Formularzem Informacyjnym i regulaminem
              danego pożyczkodawcy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              4. Odpowiedzialność i aktualność danych
            </h2>
            <p className="mt-2 text-ink-muted">
              Administrator dokłada starań, aby prezentowane parametry pożyczek pozabankowych
              0% oraz przykłady z oficjalnych regulaminów były rzetelne i przejrzyste. Z uwagi na
              zmiany ofert instytucji pożyczkowych dane wyświetlane w serwisie (stan na 25.12.2026)
              mają charakter informacyjny i mogą ulec zmianie - w szczególności dla promocji z
              określoną datą końcową (np. Rodzinne Pożyczki - I Edycja do 31.12.2026).
            </p>
            <p className="mt-2 text-ink-muted">
              Administrator nie ponosi odpowiedzialności za decyzje finansowe podjęte przez
              użytkownika, treść zewnętrznych stron internetowych ani wykonanie umów zawartych
              z podmiotami trzecimi.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              5. Reklamacje i zgłaszanie błędów w danych
            </h2>
            <p className="mt-2 text-ink-muted">
              Uwagi dotyczące działania serwisu, nieaktualnych parametrów produktów lub
              reklamacje związane z funkcjonowaniem witryny można kierować na adres e-mail:{' '}
              <span className="bg-paper px-1 font-medium text-ink">
                {SITE_CONFIG.owner.email}
              </span>
              . Zgłoszenia rozpatrywane są w terminie do 14 dni od daty ich otrzymania.
              Reklamacje dotyczące samej umowy pożyczki należy składać bezpośrednio do
              instytucji pożyczkowej będącej stroną umowy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              6. Prawa autorskie i postanowienia końcowe
            </h2>
            <p className="mt-2 text-ink-muted">
              Układ strony, teksty informacyjne, odpowiedzi FAQ oraz elementy graficzne
              (z wyłączeniem znaków towarowych podmiotów trzecich użytych w celach
              identyfikacyjnych i informacyjnych) podlegają ochronie prawnej. Administrator
              zastrzega prawo do zmiany niniejszego regulaminu wraz z aktualizacją daty
              obowiązywania w nagłówku dokumentu.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
