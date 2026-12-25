import { SITE_CONFIG } from '../data/siteConfig';

interface LegalPageProps {
  onNavigate: (href: string) => void;
}

export function PrivacyPage({ onNavigate }: LegalPageProps) {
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
            Polityka prywatności
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Informacje wymagane przepisami RODO · Ostatnia aktualizacja: {SITE_CONFIG.lastUpdated}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Zakres i zasady ogólne
            </h2>
            <p className="mt-2 text-ink-muted">
              Niniejsza polityka prywatności opisuje zasady przetwarzania danych osobowych
              użytkowników serwisu {SITE_CONFIG.brandName} zgodnie z Rozporządzeniem Parlamentu
              Europejskiego i Rady (UE) 2016/679 (RODO) oraz ustawą o ochronie danych osobowych.
              Serwis działa w modelu minimalizacji danych - nie wymaga zakładania konta,
              logowania ani podawania danych finansowych.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              2. Cele i podstawy prawne przetwarzania danych
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-ink-muted">
              <li>
                <strong className="font-semibold text-ink">Korespondencja z użytkownikiem:</strong>{' '}
                dane przekazane dobrowolnie w wiadomości e-mail lub formularzu kontaktowym
                przetwarzane są w celu udzielenia odpowiedzi i obsługi zgłoszenia (podstawa:
                art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes administratora).
              </li>
              <li>
                <strong className="font-semibold text-ink">Bezpieczeństwo techniczne i logi serwera:</strong>{' '}
                standardowe dane techniczne połączenia (np. adres IP, czas żądania, nagłówek
                przeglądarki) mogą być zapisywane wyłącznie przez dostawcę hostingu w celach
                zabezpieczenia przed nadużyciami i diagnostyki błędów (podstawa: art. 6 ust. 1 lit. f RODO).
              </li>
              <li>
                <strong className="font-semibold text-ink">Obowiązki prawne:</strong>{' '}
                ewentualne przetwarzanie związane z realizacją żądań organów publicznych lub
                obsługą reklamacji (podstawa: art. 6 ust. 1 lit. c RODO).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              3. Odbiorcy danych i linki do zewnętrznych podmiotów
            </h2>
            <p className="mt-2 text-ink-muted">
              Dane techniczne serwera mogą być przetwarzane przez podmioty świadczące usługi
              hostingowe oraz obsługę poczty elektronicznej na podstawie odpowiednich umów
              powierzenia. Serwis zawiera linki partnerskie (sponsored) prowadzące do zewnętrznych
              pożyczkodawców. Po opuszczeniu niniejszej witryny przetwarzanie danych osobowych
              odbywa się wyłącznie na zasadach określonych w politykach prywatności tych
              podmiotów trzecich.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              4. Okres przechowywania danych i brak profilowania
            </h2>
            <p className="mt-2 text-ink-muted">
              Dane z korespondencji przechowywane są przez czas niezbędny do załatwienia sprawy
              oraz ewentualnego dochodzenia lub obrony przed roszczeniami, jednak nie dłużej niż
              przewidują przepisy prawa. Serwis nie prowadzi zautomatyzowanego podejmowania
              decyzji ani profilowania użytkowników.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              5. Prawa osoby, której dane dotyczą
            </h2>
            <p className="mt-2 text-ink-muted">
              Każdej osobie przysługuje prawo dostępu do swoich danych, ich sprostowania,
              usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu wobec przetwarzania
              opartego na prawnie uzasadnionym interesie oraz prawo wniesienia skargi do organu
              nadzorczego - Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              6. Bezpieczeństwo danych
            </h2>
            <p className="mt-2 text-ink-muted">
              Połączenie z serwisem realizowane jest z użyciem szyfrowanego protokołu HTTPS.
              Dostęp do skrzynek kontaktowych jest ograniczony wyłącznie do administratora.
            </p>
          </section>

          {/* Dane właściciela / administratora umieszczone świadomie NA KOŃCU dokumentu */}
          <section
            id="administrator-danych"
            aria-labelledby="admin-heading"
            className="border border-ink bg-paper p-6 rounded-[2px]"
          >
            <h2 id="admin-heading" className="font-display text-xl font-bold text-ink">
              7. Dane właściciela / administratora danych osobowych
            </h2>
            <p className="mt-1.5 text-xs text-fanta-dark font-medium">
              Dane administratora do uzupełnienia ręcznego (edycja centralna w pliku{' '}
              <code className="font-mono">src/data/siteConfig.ts</code>).
            </p>

            <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="grid gap-1 sm:grid-cols-3">
                <dt className="font-semibold text-ink">Administrator:</dt>
                <dd className="sm:col-span-2 text-ink-muted">{SITE_CONFIG.owner.legalName}</dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-3">
                <dt className="font-semibold text-ink">Adres:</dt>
                <dd className="sm:col-span-2 text-ink-muted">
                  {SITE_CONFIG.owner.street}, {SITE_CONFIG.owner.city}, {SITE_CONFIG.owner.country}
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-3">
                <dt className="font-semibold text-ink">NIP / REGON:</dt>
                <dd className="sm:col-span-2 text-ink-muted">
                  {SITE_CONFIG.owner.nip} · {SITE_CONFIG.owner.regon}
                </dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-3">
                <dt className="font-semibold text-ink">E-mail (RODO):</dt>
                <dd className="sm:col-span-2 text-ink-muted">{SITE_CONFIG.owner.privacyEmail}</dd>
              </div>
              <div className="grid gap-1 sm:grid-cols-3">
                <dt className="font-semibold text-ink">Telefon:</dt>
                <dd className="sm:col-span-2 text-ink-muted">{SITE_CONFIG.owner.phone}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </article>
  );
}
