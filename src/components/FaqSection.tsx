import { useEffect, useState } from 'react';
import { Link2, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { parseFaqHash } from '../utils/catalog';

/**
 * Sekcja FAQ zgodna ze ścisłymi wytycznymi:
 * - każde pytanie jako nagłówek H3 wewnątrz natywnego <details>,
 * - podsekcje wewnątrz odpowiedzi jako H4,
 * - każde pytanie ma własny stabilny atrybut id do kotwicy #,
 * - wejście z kotwicy #faq-... otwiera odpowiedź od razu i przewija do pytania.
 */
export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    const targetId = parseFaqHash(window.location.hash);
    return targetId ? { [targetId]: true } : {};
  });

  useEffect(() => {
    const syncFromHash = () => {
      const targetId = parseFaqHash(window.location.hash);
      if (!targetId) return;

      setOpenIds((prev) => ({ ...prev, [targetId]: true }));

      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          if (el instanceof HTMLDetailsElement) {
            el.open = true;
          }
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => ({ ...prev, [id]: isOpen }));
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const newHash = `#${id}`;
    window.history.pushState(null, '', newHash);
    setOpenIds((prev) => ({ ...prev, [id]: true }));
    const el = document.getElementById(id);
    if (el) {
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-ink pb-5">
          <h2
            id="faq-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            Najczęściej zadawane pytania (FAQ)
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Każde pytanie posiada własną kotwicę (#). Otwarcie linku z kotwicą natychmiast
            rozwija powiązaną odpowiedź.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              id={item.id}
              open={Boolean(openIds[item.id])}
              onToggle={(e) => handleToggle(item.id, e.currentTarget.open)}
              className="scroll-mt-24 border border-line bg-white rounded-[2px] transition-colors"
            >
              <summary className="flex items-start justify-between gap-4 px-5 py-4 hover:bg-paper">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
                    {item.question}
                  </h3>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    title={`Bezpośredni link do pytania: ${item.question}`}
                    aria-label={`Bezpośredni link do pytania: ${item.question}`}
                    className="inline-flex shrink-0 items-center text-ink-muted hover:text-cola transition-colors"
                  >
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <Plus
                  className="faq-plus-icon mt-1 h-5 w-5 shrink-0 text-cola"
                  aria-hidden="true"
                />
              </summary>

              <div className="border-t border-line bg-paper/45 px-5 py-5 text-sm leading-relaxed text-ink">
                <p className="max-w-prose text-ink">{item.intro}</p>

                {item.subsections && item.subsections.length > 0 && (
                  <div className="mt-4 space-y-4">
                    {item.subsections.map((sub) => (
                      <div key={sub.heading}>
                        <h4 className="font-display text-sm font-bold text-ink">
                          {sub.heading}
                        </h4>
                        <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {item.note && (
                  <p className="mt-4 border-t border-line pt-3 text-xs text-ink-muted">
                    {item.note}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-6 text-xs text-ink-muted">
          Szukasz pytań o logowanie, numer infolinii lub spłatę konkretnej firmy?{' '}
          <a
            href="#faq-marek"
            title="Przejdź do osobnych sekcji FAQ dla 11 marek (110 pytań)"
            className="font-bold text-cola underline hover:text-cola-dark"
          >
            Przejdź do FAQ poszczególnych marek (11 firm, 110 pytań) ↓
          </a>
        </p>
      </div>
    </section>
  );
}
