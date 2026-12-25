import { ArrowDownRight } from 'lucide-react';
import { CATALOG_META, DISCREPANCIES } from '../data/catalog';

interface HeroProps {
  offersCount: number;
  intermediariesCount: number;
  excludedCount: number;
  sourcesCount: number;
  onNavigate: (href: string) => void;
}

export function Hero({
  offersCount,
  intermediariesCount,
  excludedCount,
  sourcesCount,
  onNavigate,
}: HeroProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-medium text-ink-muted">
            {CATALOG_META.title} - Polska
            <span className="mx-2" aria-hidden="true">·</span>
            Stan danych na: {CATALOG_META.dataAsOfPl}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.1rem]"
          >
            Pierwsza pożyczka 0% - porównanie 12 chwilówek i kosztów
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {CATALOG_META.importantNotice}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/#ranking"
              title="Przejdź do tabeli porównawczej 12 pierwszych pożyczek 0%"
              onClick={(e) => handleJump(e, '/#ranking')}
              className="inline-flex items-center gap-2 bg-cola px-6 py-3 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap shrink-0"
            >
              Przejdź do zestawienia ({offersCount})
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/#koszty"
              title="Przejdź do porównania kosztów 0% i konsekwencji opóźnień"
              onClick={(e) => handleJump(e, '/#koszty')}
              className="inline-flex items-center border border-ink bg-white px-5 py-3 text-sm font-bold text-ink rounded-[2px] hover:bg-ink hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Porównaj koszty
            </a>
          </div>

          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ink-muted">
            Materiał informacyjny - nie stanowi doradztwa finansowego ani rekomendacji.
            Przyciski "Strona pożyczki" mogą być linkami partnerskimi (sponsored), bez
            dodatkowych opłat dla użytkownika.
          </p>
        </div>

        {/* Prawa kolumna: zakres katalogu i najważniejsze różnice w regulaminach */}
        <aside
          aria-label="Zakres zestawienia i kluczowe informacje"
          className="flex flex-col justify-between border border-ink bg-white p-6 lg:col-span-5 rounded-[2px]"
        >
          <div>
            <h2 className="font-display text-lg font-bold text-ink">
              Zakres weryfikacji ({CATALOG_META.dataAsOfPl})
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {CATALOG_META.noScoringNotice}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-4">
              <div>
                <dt className="text-xs text-ink-muted">Marki w katalogu 0%</dt>
                <dd className="mt-0.5 font-mono text-2xl font-semibold text-cola tabular-nums">
                  {offersCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Pośrednicy / agregatory</dt>
                <dd className="mt-0.5 font-mono text-2xl font-semibold text-fanta-dark tabular-nums">
                  {intermediariesCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Pozycje wykluczone</dt>
                <dd className="mt-0.5 font-mono text-2xl font-semibold text-ink tabular-nums">
                  {excludedCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Sprawdzone źródła</dt>
                <dd className="mt-0.5 font-mono text-2xl font-semibold text-sprite-dark tabular-nums">
                  {sourcesCount}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <h3 className="text-xs font-bold text-ink">
              Najważniejsze rozbieżności w regulaminach:
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-snug text-ink-muted">
              {DISCREPANCIES.slice(0, 3).map((d) => (
                <li key={d.brand}>
                  <strong className="font-semibold text-ink">{d.brand}:</strong> {d.detail}
                </li>
              ))}
            </ul>
            <a
              href="/#metodyka"
              onClick={(e) => handleJump(e, '/#metodyka')}
              title="Zobacz pełną listę rozbieżności i metodykę porównania"
              className="mt-2.5 inline-block text-xs font-bold text-cola hover:underline"
            >
              Wszystkie rozbieżności i metodyka →
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
