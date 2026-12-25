import { useEffect, useState } from 'react';
import { ChevronDown, Link2, Plus } from 'lucide-react';
import { BRAND_FAQS } from '../data/brandFaqs';
import { VERIFIED_OFFERS } from '../data/catalog';
import { resolveBrandFaqTarget } from '../utils/catalog';
import { LoanLogo } from './LoanLogo';

const DIRECT_MODEL_MAP = new Map(VERIFIED_OFFERS.map((o) => [o.id, o.isDirectModel]));
const ALL_BRAND_IDS = BRAND_FAQS.map((b) => b.offerId);

/**
 * Osobne sekcje FAQ dla 11 marek (110 pytań i odpowiedzi):
 * - każda marka w natywnym <details id="faq-marka-<slug>"> z logotypem WebP i danymi kontaktowymi,
 * - każde pytanie jako nagłówek H3 wewnątrz natywnego <details id="faq-<slug>-<numer>">,
 * - podsekcje (kontakt i godziny obsługi) jako H4,
 * - wejście z kotwicy #faq-<slug>-<n> otwiera zarówno blok marki, jak i konkretne pytanie.
 */
export function BrandFaqSection() {
  const [openBrands, setOpenBrands] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    const { brandOfferId } = resolveBrandFaqTarget(window.location.hash, ALL_BRAND_IDS);
    return brandOfferId ? { [brandOfferId]: true } : {};
  });

  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    const { questionId } = resolveBrandFaqTarget(window.location.hash, ALL_BRAND_IDS);
    return questionId ? { [questionId]: true } : {};
  });

  useEffect(() => {
    const syncFromHash = () => {
      const { brandOfferId, questionId } = resolveBrandFaqTarget(
        window.location.hash,
        ALL_BRAND_IDS,
      );
      if (!brandOfferId) return;

      setOpenBrands((prev) => ({ ...prev, [brandOfferId]: true }));
      if (questionId) {
        setOpenQuestions((prev) => ({ ...prev, [questionId]: true }));
      }

      requestAnimationFrame(() => {
        const brandEl = document.getElementById(`faq-marka-${brandOfferId}`);
        if (brandEl instanceof HTMLDetailsElement) {
          brandEl.open = true;
        }
        const targetId = questionId ?? `faq-marka-${brandOfferId}`;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          if (targetEl instanceof HTMLDetailsElement) {
            targetEl.open = true;
          }
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openAndScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    brandOfferId: string,
    questionId: string | null,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const targetId = questionId ?? `faq-marka-${brandOfferId}`;
    window.history.pushState(null, '', `#${targetId}`);

    setOpenBrands((prev) => ({ ...prev, [brandOfferId]: true }));
    if (questionId) {
      setOpenQuestions((prev) => ({ ...prev, [questionId]: true }));
    }

    requestAnimationFrame(() => {
      const brandEl = document.getElementById(`faq-marka-${brandOfferId}`);
      if (brandEl instanceof HTMLDetailsElement) {
        brandEl.open = true;
      }
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (targetEl instanceof HTMLDetailsElement) {
          targetEl.open = true;
        }
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <section
      id="faq-marek"
      aria-labelledby="faq-marek-heading"
      className="scroll-mt-20 border-t border-line bg-paper py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-ink pb-5">
          <h2
            id="faq-marek-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            FAQ dla poszczególnych marek (11 firm, 110 pytań)
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">
            Osobne pytania i odpowiedzi dotyczące logowania, kontaktu, spłaty, promocji 0%
            oraz postępowania przy opóźnieniu. Dane do spłaty i aktualną kwotę zawsze potwierdzaj
            w umowie lub oficjalnym Profilu Klienta.
          </p>
        </div>

        {/* Szybkie przejście do wybranej marki */}
        <nav aria-label="Szybkie przejście do FAQ wybranej marki" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {BRAND_FAQS.map((chapter) => (
              <li key={chapter.offerId}>
                <a
                  href={`#faq-marka-${chapter.offerId}`}
                  onClick={(e) => openAndScroll(e, chapter.offerId, null)}
                  title={`Przejdź do FAQ marki ${chapter.brand} (10 pytań)`}
                  className="inline-flex items-center border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink rounded-[2px] hover:border-ink hover:text-cola transition-colors"
                >
                  {chapter.brand}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Lista 11 rozdziałów FAQ */}
        <div className="mt-6 space-y-3" data-testid="brand-faq-list">
          {BRAND_FAQS.map((chapter) => {
            const isDirect = DIRECT_MODEL_MAP.get(chapter.offerId) ?? true;
            const isBrandOpen = Boolean(openBrands[chapter.offerId]);

            return (
              <details
                key={chapter.offerId}
                id={`faq-marka-${chapter.offerId}`}
                data-testid={`brand-faq-${chapter.offerId}`}
                open={isBrandOpen}
                onToggle={(e) => {
                  const open = e.currentTarget.open;
                  setOpenBrands((prev) => ({ ...prev, [chapter.offerId]: open }));
                }}
                className="scroll-mt-24 border border-line bg-white rounded-[2px] hover:border-ink transition-colors"
              >
                <summary className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-5 hover:bg-paper/60">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <LoanLogo
                      offerId={chapter.offerId}
                      brand={chapter.brand}
                      isDirectModel={isDirect}
                    />
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-lg font-extrabold text-ink">
                          {chapter.brand}
                        </span>
                        <a
                          href={`#faq-marka-${chapter.offerId}`}
                          onClick={(e) => openAndScroll(e, chapter.offerId, null)}
                          title={`Bezpośredni link do FAQ marki ${chapter.brand}`}
                          aria-label={`Bezpośredni link do FAQ marki ${chapter.brand}`}
                          className="inline-flex shrink-0 items-center text-ink-muted hover:text-cola"
                        >
                          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <p className="mt-0.5 text-xs text-ink-muted">{chapter.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 ml-auto">
                    {chapter.contact.phone && (
                      <span className="hidden md:inline font-mono text-xs text-ink-muted whitespace-nowrap">
                        tel. {chapter.contact.phone}
                      </span>
                    )}
                    <span className="text-xs font-bold text-ink whitespace-nowrap">
                      {chapter.items.length} pytań
                    </span>
                    <ChevronDown
                      className="faq-chevron-icon h-5 w-5 shrink-0 text-cola"
                      aria-hidden="true"
                    />
                  </div>
                </summary>

                <div className="border-t border-line bg-white px-4 py-5 sm:px-6 sm:py-6">
                  {/* Szybkie fakty + ważne ostrzeżenie */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border-l-2 border-ink bg-paper p-4 text-xs leading-relaxed text-ink">
                      <h4 className="font-display text-xs font-bold text-ink">
                        Najważniejsze fakty
                      </h4>
                      <p className="mt-1 text-ink-muted">{chapter.quickFacts}</p>
                    </div>
                    <div className="border-l-2 border-fanta bg-[#fff8f1] p-4 text-xs leading-relaxed text-ink">
                      <h4 className="font-display text-xs font-bold text-fanta-dark">
                        Ważne zastrzeżenie
                      </h4>
                      <p className="mt-1 text-ink">{chapter.importantNote}</p>
                    </div>
                  </div>

                  {/* Skrót kontaktowy */}
                  <div className="mt-4 border border-line bg-paper/50 p-4 rounded-[2px]">
                    <h4 className="font-display text-xs font-bold text-ink">
                      Kontakt i godziny obsługi - {chapter.brand}
                    </h4>
                    <dl className="mt-2 grid gap-x-6 gap-y-1.5 text-xs text-ink-muted sm:grid-cols-2">
                      {chapter.contact.phone && (
                        <div>
                          <dt className="inline font-semibold text-ink">Telefon: </dt>
                          <dd className="inline font-mono text-ink">{chapter.contact.phone}</dd>
                        </div>
                      )}
                      {chapter.contact.email && (
                        <div>
                          <dt className="inline font-semibold text-ink">E-mail: </dt>
                          <dd className="inline font-mono text-ink">{chapter.contact.email}</dd>
                        </div>
                      )}
                      {chapter.contact.hours && (
                        <div>
                          <dt className="inline font-semibold text-ink">Godziny pracy: </dt>
                          <dd className="inline">{chapter.contact.hours}</dd>
                        </div>
                      )}
                      {chapter.contact.collections && (
                        <div>
                          <dt className="inline font-semibold text-ink">Windykacja / wsparcie: </dt>
                          <dd className="inline">{chapter.contact.collections}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  {/* 10 pytań i odpowiedzi (każde pytanie jako H3 + własna kotwica #) */}
                  <div className="mt-5 space-y-2.5">
                    {chapter.items.map((item) => (
                      <details
                        key={item.id}
                        id={item.id}
                        open={Boolean(openQuestions[item.id])}
                        onToggle={(e) => {
                          e.stopPropagation();
                          const open = e.currentTarget.open;
                          setOpenQuestions((prev) => ({ ...prev, [item.id]: open }));
                        }}
                        className="scroll-mt-24 border border-line bg-white rounded-[2px]"
                      >
                        <summary className="flex items-start justify-between gap-4 px-4 py-3 hover:bg-paper/70">
                          <div className="flex min-w-0 items-baseline gap-2">
                            <h3 className="font-display text-sm font-bold leading-snug text-ink sm:text-[15px]">
                              {item.question}
                            </h3>
                            <a
                              href={`#${item.id}`}
                              onClick={(e) => openAndScroll(e, chapter.offerId, item.id)}
                              title={`Bezpośredni link do pytania: ${item.question}`}
                              aria-label={`Bezpośredni link do pytania: ${item.question}`}
                              className="inline-flex shrink-0 items-center text-ink-muted hover:text-cola transition-colors"
                            >
                              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <Plus
                            className="faq-plus-icon mt-0.5 h-4 w-4 shrink-0 text-cola"
                            aria-hidden="true"
                          />
                        </summary>

                        <div className="border-t border-line bg-paper/40 px-4 py-3.5 text-sm leading-relaxed text-ink">
                          <p className="max-w-prose">{item.answer}</p>
                          {item.subHeading && item.subBody && (
                            <div className="mt-3">
                              <h4 className="font-display text-xs font-bold text-ink">
                                {item.subHeading}
                              </h4>
                              <p className="mt-1 max-w-prose text-xs text-ink-muted">
                                {item.subBody}
                              </p>
                            </div>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>

                  {/* Oficjalne źródła marki */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs">
                    <span className="font-bold text-ink">Oficjalne strony:</span>
                    {chapter.sources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Oficjalna strona ${chapter.brand}: ${src.label}`}
                        className="font-medium text-ink underline hover:text-cola"
                      >
                        {src.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        <p className="mt-6 border-l-2 border-sprite bg-white p-4 text-xs leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">Ważne dla czytelnika:</strong> Pożyczka nie
          jest dodatkowym dochodem. Zanim złożysz wniosek, upewnij się, że po opłaceniu codziennych
          kosztów życia pozostaje bezpieczna nadwyżka na terminową spłatę zobowiązania.
        </p>
      </div>
    </section>
  );
}
