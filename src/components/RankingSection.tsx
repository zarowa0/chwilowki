import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, RotateCcw, Search } from 'lucide-react';
import { CATALOG_META, type VerifiedOffer } from '../data/catalog';
import {
  DEFAULT_CATALOG_FILTERS,
  filterOffers,
  formatAgeBounds,
  formatPlnOrEmpty,
  formatPromoRange,
  formatTermDisplay,
  formatVerificationFee,
  sortOffers,
  type CatalogFilters,
  type FeeFilter,
  type MaxAmountFilter,
  type ModelFilter,
  type SortOption,
  type TermFilter,
} from '../utils/catalog';
import { BRAND_FAQ_IDS } from '../data/brandFaqs';
import { LoanLogo } from './LoanLogo';

interface RankingSectionProps {
  offers: VerifiedOffer[];
  onNavigate?: (href: string) => void;
}

export function RankingSection({ offers, onNavigate }: RankingSectionProps) {
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_CATALOG_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const visibleOffers = useMemo(() => {
    const filtered = filterOffers(offers, filters);
    return sortOffers(filtered, sortBy);
  }, [offers, filters, sortBy]);

  const hasActiveFilters =
    filters.query !== '' ||
    filters.model !== 'all' ||
    filters.maxAmount !== 'all' ||
    filters.term !== 'all' ||
    filters.fee !== 'all' ||
    filters.onlyNoIncomeDoc;

  const resetAll = () => {
    setFilters(DEFAULT_CATALOG_FILTERS);
    setSortBy('default');
  };

  return (
    <section
      id="ranking"
      aria-labelledby="ranking-heading"
      className="scroll-mt-20 border-b border-line bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-ink pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="ranking-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Ranking 0% - porównanie parametrów promocji
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
              Wyłącznie marki z potwierdzoną promocją 0% dla nowych klientów (stan na{' '}
              {CATALOG_META.dataAsOfPl}). Bez oceny punktowej i bez narzuconych pozycji 1-12.
            </p>
          </div>
          <p className="text-sm font-medium text-ink tabular-nums whitespace-nowrap shrink-0">
            Wyświetlono: <strong className="font-mono">{visibleOffers.length}</strong> z{' '}
            <span className="font-mono">{offers.length}</span> marek
          </p>
        </div>

        {/* Filtry i sortowanie */}
        <div
          role="region"
          aria-label="Filtry i sortowanie zestawienia"
          className="mt-6 border border-line bg-paper p-4 sm:p-5 rounded-[2px]"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <label htmlFor="filter-search" className="block text-xs font-bold text-ink">
                Szukaj marki, firmy lub operatora
              </label>
              <div className="relative mt-1.5">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="filter-search"
                  type="search"
                  value={filters.query}
                  onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
                  placeholder="Np. Wonga, Fincapital, Aventus..."
                  className="h-10 w-full border border-line bg-white pl-9 pr-3 text-sm text-ink rounded-[2px] placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="filter-model" className="block text-xs font-bold text-ink">
                Model
              </label>
              <select
                id="filter-model"
                value={filters.model}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, model: e.target.value as ModelFilter }))
                }
                className="mt-1.5 h-10 w-full border border-line bg-white pl-3 pr-7 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
              >
                <option value="all">Wszystkie</option>
                <option value="direct">Bezpośredni</option>
                <option value="intermediary">Z pośrednikiem</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="filter-max" className="block text-xs font-bold text-ink">
                Maks. kwota 0%
              </label>
              <select
                id="filter-max"
                value={filters.maxAmount}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    maxAmount: e.target.value as MaxAmountFilter,
                  }))
                }
                className="mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
              >
                <option value="all">Wszystkie kwoty</option>
                <option value="upTo3000">Do 3 000 zł</option>
                <option value="upTo5000">Do 5 000 zł</option>
                <option value="upTo6000">Do 6 000 zł</option>
                <option value="over6000">Powyżej 6 000 zł</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="filter-term" className="block text-xs font-bold text-ink">
                Okres promo
              </label>
              <select
                id="filter-term"
                value={filters.term}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, term: e.target.value as TermFilter }))
                }
                className="mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
              >
                <option value="all">Wszystkie okresy</option>
                <option value="30">30 dni</option>
                <option value="61">61 dni</option>
                <option value="65">65 dni</option>
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="sort-order" className="block text-xs font-bold text-ink">
                Sortuj według
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="mt-1.5 h-10 w-full border border-ink bg-white pl-3 pr-8 text-sm font-medium text-ink rounded-[2px] focus:border-cola focus:outline-none"
              >
                <option value="default">Kolejność domyślna</option>
                <option value="nameAsc">Nazwa marki: A-Z</option>
                <option value="maxDesc">Maks. kwota 0%: najwyższa</option>
                <option value="minAsc">Min. kwota 0%: najniższa</option>
                <option value="termDesc">Okres promo: najdłuższy</option>
                <option value="repeatDesc">Kolejna: najwyższa</option>
                <option value="feeAsc">Opłata weryf.: najniższa</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2 text-sm text-ink">
                <label htmlFor="filter-fee" className="text-xs font-bold text-ink-muted">
                  Weryfikacja tożsamości:
                </label>
                <select
                  id="filter-fee"
                  value={filters.fee}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, fee: e.target.value as FeeFilter }))
                  }
                  className="h-8 border border-line bg-white px-2 text-xs text-ink rounded-[2px]"
                >
                  <option value="all">Wszystkie</option>
                  <option value="zeroBankLogin">0 zł (logowanie do banku)</option>
                  <option value="paidTransfer">Przelew symboliczny (0,01-0,10 zł)</option>
                </select>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink select-none">
                <input
                  type="checkbox"
                  checked={filters.onlyNoIncomeDoc}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, onlyNoIncomeDoc: e.target.checked }))
                  }
                  className="h-4 w-4 accent-sprite rounded-[2px]"
                />
                <span>Ukryj oferty wymagające dokumentu dochodu</span>
              </label>
            </div>

            <button
              type="button"
              onClick={resetAll}
              disabled={!hasActiveFilters && sortBy === 'default'}
              className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink rounded-[2px] hover:border-ink disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Wyczyść filtry
            </button>
          </div>
        </div>

        {/* Lista marek */}
        {visibleOffers.length === 0 ? (
          <div className="mt-8 border border-line bg-paper px-6 py-12 text-center rounded-[2px]">
            <p className="font-display text-lg font-bold text-ink">
              Brak pozycji spełniających wybrane kryteria
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Zmień filtry lub wyczyść wyszukiwanie, aby wyświetlić wszystkie {offers.length} marek.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 inline-flex items-center gap-2 bg-ink px-4 py-2 text-xs font-bold text-white rounded-[2px] hover:bg-cola transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Resetuj filtry
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-3" data-testid="ranking-list">
            {visibleOffers.map((offer, index) => {
              const isExpiringSoon = offer.brand === 'Rodzinne Pożyczki';
              const isSingleAmountOnly =
                offer.minPromoAmount !== null &&
                offer.maxPromoAmount !== null &&
                offer.minPromoAmount === offer.maxPromoAmount;

              return (
                <article
                  key={offer.id}
                  data-testid="ranking-item"
                  className="border border-line bg-white rounded-[2px] hover:border-ink transition-colors"
                >
                  <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(285px,1.25fr)_minmax(460px,2.05fr)_auto] lg:items-center lg:gap-7">
                    {/* Marka i model (bez sztucznych punktów ani medali) */}
                    <div className="flex flex-col items-start gap-2.5 min-w-0 sm:flex-row sm:items-start sm:gap-3.5">
                      <LoanLogo
                        offerId={offer.id}
                        brand={offer.brand}
                        isDirectModel={offer.isDirectModel}
                        eager={index < 2}
                      />

                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold leading-snug text-ink">
                          {offer.brand}
                        </h3>
                        <p className="mt-0.5 text-xs leading-normal text-ink-muted">
                          {offer.product}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                          {offer.isDirectModel ? (
                            <span className="font-medium text-ink">Pożyczkodawca bezpośredni</span>
                          ) : (
                            <span className="font-medium text-fanta-dark">{offer.model}</span>
                          )}
                          {isExpiringSoon && (
                            <>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span className="font-semibold text-cola">Ważna do 31.12.2026</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Kluczowe parametry oferty */}
                    <dl className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-line pt-4 sm:grid-cols-4 sm:gap-x-4 lg:border-t-0 lg:pt-0 xl:gap-x-5">
                      <div>
                        <dt className="text-xs text-ink-muted whitespace-nowrap">Zakres 0%</dt>
                        <dd className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap">
                          {formatPromoRange(offer.minPromoAmount, offer.maxPromoAmount)}
                        </dd>
                        {isSingleAmountOnly && (
                          <dd className="text-[11px] text-fanta-dark whitespace-nowrap">stała kwota 7 000 zł</dd>
                        )}
                      </div>

                      <div>
                        <dt className="text-xs text-ink-muted whitespace-nowrap">Okres / RRSO</dt>
                        <dd className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap">
                          {formatTermDisplay(offer)}
                        </dd>
                        <dd className="text-xs font-medium text-sprite-dark tabular-nums whitespace-nowrap">
                          RRSO {offer.promoRrso} (terminowo)
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs text-ink-muted whitespace-nowrap">Opłata weryf.</dt>
                        <dd className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap">
                          {formatVerificationFee(offer.verificationFee)}
                        </dd>
                        <dd className="text-xs text-ink-muted whitespace-nowrap">
                          {offer.verificationFee === 0
                            ? 'Logowanie do banku'
                            : `Wiek: ${formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)}`}
                        </dd>
                      </div>

                      <div>
                        {offer.repeatLoanMax !== null ? (
                          <>
                            <dt className="text-xs text-ink-muted whitespace-nowrap">Kolejna kwota</dt>
                            <dd className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap">
                              do {formatPlnOrEmpty(offer.repeatLoanMax)}
                            </dd>
                          </>
                        ) : (
                          <>
                            <dt className="text-xs text-ink-muted whitespace-nowrap">Wiek klienta</dt>
                            <dd className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums whitespace-nowrap">
                              {formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)}
                            </dd>
                          </>
                        )}
                        <dd className="text-xs text-ink-muted whitespace-nowrap">
                          {offer.requirements.requiresIncomeDoc
                            ? 'Wymaga dok. dochodu'
                            : 'Wg oceny zdolności'}
                        </dd>
                      </div>
                    </dl>

                    {/* Przycisk Strona pożyczki + adnotacja sponsored */}
                    <div className="flex flex-col items-stretch border-t border-line pt-4 lg:items-end lg:border-t-0 lg:pt-0">
                      <a
                        href={offer.offerUrl}
                        target="_blank"
                        rel="sponsored nofollow noopener noreferrer"
                        title={`Otwórz stronę pożyczki ${offer.brand} (${offer.product}) - link partnerski (sponsored), zewnętrzna witryna`}
                        data-affiliate-slot={offer.id}
                        className="inline-flex w-full items-center justify-center gap-2 bg-cola px-5 py-2.5 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors whitespace-nowrap lg:w-auto"
                      >
                        Strona pożyczki
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="mt-1.5 text-center text-[11px] text-ink-muted whitespace-nowrap lg:text-right">
                        Link partnerski (sponsored)
                      </span>
                    </div>
                  </div>

                  {/* Szczegóły oferty, wymogi i dokumenty */}
                  <details className="border-t border-line bg-paper/60">
                    <summary className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs font-medium text-ink-muted hover:text-ink sm:px-5">
                      <span className="truncate">
                        Szczegóły oferty, wymogi i dokumenty
                        <span className="mx-2" aria-hidden="true">·</span>
                        {offer.legalLender}
                      </span>
                      <ChevronDown
                        className="faq-chevron-icon h-4 w-4 shrink-0 text-ink-muted"
                        aria-hidden="true"
                      />
                    </summary>

                    <div className="border-t border-line bg-white px-4 py-5 text-sm leading-relaxed text-ink sm:px-5">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2.5">
                          <h4 className="font-display text-sm font-bold text-ink">
                            Warunki promocji i podmiot prawny
                          </h4>
                          <dl className="space-y-1.5 text-xs text-ink-muted">
                            <div>
                              <dt className="inline font-semibold text-ink">Pożyczkodawca prawny: </dt>
                              <dd className="inline">{offer.legalLender}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-ink">Pośrednik / operator: </dt>
                              <dd className="inline">{offer.operator}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-ink">Status oferty: </dt>
                              <dd className="inline">{offer.status}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-ink">Warunek 0%: </dt>
                              <dd className="inline">{offer.conditionZero}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-ink">Konsekwencja spóźnienia: </dt>
                              <dd className="inline">{offer.delayConsequence}</dd>
                            </div>
                            {offer.optionalServices && (
                              <div>
                                <dt className="inline font-semibold text-ink">Weryfikacja / usługi opcjonalne: </dt>
                                <dd className="inline">{offer.optionalServices}</dd>
                              </div>
                            )}
                            {offer.repeatRrso && (
                              <div>
                                <dt className="inline font-semibold text-ink">RRSO kolejnej / standardowej: </dt>
                                <dd className="inline">{offer.repeatRrso}</dd>
                              </div>
                            )}
                          </dl>
                        </div>

                        <div className="space-y-2.5">
                          <h4 className="font-display text-sm font-bold text-ink">
                            Wymogi formalne i weryfikacja
                          </h4>
                          <dl className="space-y-1.5 text-xs text-ink-muted">
                            <div>
                              <dt className="inline font-semibold text-ink">Wiek: </dt>
                              <dd className="inline">{formatAgeBounds(offer.requirements.ageMin, offer.requirements.ageMax)}</dd>
                            </div>
                            {offer.requirements.citizenship && (
                              <div>
                                <dt className="inline font-semibold text-ink">Obywatelstwo / rezydencja: </dt>
                                <dd className="inline">{offer.requirements.citizenship}</dd>
                              </div>
                            )}
                            {offer.requirements.idDocument && (
                              <div>
                                <dt className="inline font-semibold text-ink">Dokument tożsamości: </dt>
                                <dd className="inline">{offer.requirements.idDocument}</dd>
                              </div>
                            )}
                            {offer.requirements.verificationMethod && (
                              <div>
                                <dt className="inline font-semibold text-ink">Weryfikacja: </dt>
                                <dd className="inline">{offer.requirements.verificationMethod}</dd>
                              </div>
                            )}
                            {offer.requirements.incomeDocs && (
                              <div>
                                <dt className="inline font-semibold text-ink">Dochód / zaświadczenia: </dt>
                                <dd className="inline">{offer.requirements.incomeDocs}</dd>
                              </div>
                            )}
                            {offer.requirements.registries && (
                              <div>
                                <dt className="inline font-semibold text-ink">BIK / rejestry: </dt>
                                <dd className="inline">{offer.requirements.registries}</dd>
                              </div>
                            )}
                            {offer.requirements.peselBlock && (
                              <div>
                                <dt className="inline font-semibold text-ink">Zastrzeżony PESEL: </dt>
                                <dd className="inline">{offer.requirements.peselBlock}</dd>
                              </div>
                            )}
                            {offer.requirements.activeLoanLimit && (
                              <div>
                                <dt className="inline font-semibold text-ink">Aktywne pożyczki: </dt>
                                <dd className="inline">{offer.requirements.activeLoanLimit}</dd>
                              </div>
                            )}
                            {(offer.requirements.channel || offer.requirements.hours) && (
                              <div>
                                <dt className="inline font-semibold text-ink">Kanał i dostępność: </dt>
                                <dd className="inline">
                                  {[offer.requirements.channel, offer.requirements.hours]
                                    .filter(Boolean)
                                    .join(' · ')}
                                </dd>
                              </div>
                            )}
                          </dl>
                        </div>
                      </div>

                      {offer.tableNote && (
                        <p className="mt-4 border-t border-line pt-3 text-xs text-fanta-dark">
                          <strong className="font-semibold">Ważna uwaga:</strong> {offer.tableNote}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-xs">
                        <a
                          href={offer.primarySourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Oficjalna strona oferty ${offer.brand}`}
                          className="font-medium text-ink underline hover:text-cola"
                        >
                          Źródło główne ↗
                        </a>
                        <a
                          href={offer.regulationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Regulamin promocji lub dokument informacyjny ${offer.brand}`}
                          className="font-medium text-ink underline hover:text-cola"
                        >
                          Regulamin / dokument ↗
                        </a>
                        {offer.requirements.sourceUrl &&
                          offer.requirements.sourceUrl !== offer.primarySourceUrl && (
                            <a
                              href={offer.requirements.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Oficjalne informacje o wymogach ${offer.brand}`}
                              className="font-medium text-ink underline hover:text-cola"
                            >
                              Wymogi i FAQ ↗
                            </a>
                          )}
                        {BRAND_FAQ_IDS.has(offer.id) && (
                          <a
                            href={`/#faq-marka-${offer.id}`}
                            onClick={(e) => {
                              if (onNavigate) {
                                e.preventDefault();
                                onNavigate(`/#faq-marka-${offer.id}`);
                              }
                            }}
                            title={`Przejdź do FAQ marki ${offer.brand} (10 pytań, logowanie, kontakt, spłata)`}
                            className="font-bold text-cola hover:underline sm:ml-auto"
                          >
                            FAQ {offer.brand} (10 pytań) ↓
                          </a>
                        )}
                      </div>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
