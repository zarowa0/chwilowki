import { ArrowUpRight } from 'lucide-react';
import {
  DISCREPANCIES,
  EXCLUDED_ENTRIES,
  INTERMEDIARIES,
  METHODOLOGY_ITEMS,
  VERIFIED_SOURCES,
} from '../data/catalog';

export function ReferenceSections() {
  return (
    <>
      {/* Pośrednicy / agregatory - osobno od bezpośrednich 0% */}
      <section
        id="posrednicy"
        aria-labelledby="posrednicy-heading"
        className="scroll-mt-20 border-b border-line bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-ink pb-5">
            <h2
              id="posrednicy-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Pośrednicy i agregatory (osobna lista)
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">
              Poniższe serwisy pośredniczą w przekazywaniu wniosków do partnerów i{' '}
              <strong className="font-semibold text-ink">
                nie gwarantują własnej pożyczki 0%
              </strong>
              . Ostatecznego pożyczkodawcę oraz koszty określa dopiero oferta partnera.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {INTERMEDIARIES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-line bg-paper/50 p-5 rounded-[2px]"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="font-display text-lg font-bold text-ink">{item.name}</h3>
                    <span className="text-xs font-medium text-ink-muted">
                      {item.type} · Gwarancja 0%: {item.guaranteesOwnZero}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-ink">
                    {item.tableDeclaration}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.usageNote}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    title={`Otwórz stronę pośrednika ${item.name} - nie gwarantuje własnej pożyczki 0% (sponsored)`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cola hover:underline"
                  >
                    Strona serwisu
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span className="text-[11px] text-ink-muted">Pośrednik (sponsored)</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pozycje wykluczone */}
      <section
        id="wykluczone"
        aria-labelledby="wykluczone-heading"
        className="scroll-mt-20 border-b border-line bg-paper py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-ink pb-5">
            <h2
              id="wykluczone-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Pozycje wykluczone z rankingu 0%
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">
              Marki i grupy produktowe nieuwzględnione w głównym zestawieniu wraz z krótkim uzasadnieniem.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto border border-line bg-white rounded-[2px]">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-ink bg-paper text-ink">
                  <th scope="col" className="px-4 py-3 font-bold">Marka / grupa</th>
                  <th scope="col" className="px-4 py-3 font-bold">Powód wyłączenia</th>
                  <th scope="col" className="px-4 py-3 font-bold">Uzasadnienie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {EXCLUDED_ENTRIES.map((entry) => (
                  <tr key={entry.id} className="align-top hover:bg-paper/40">
                    <th scope="row" className="px-4 py-3 font-display text-sm font-bold text-ink whitespace-nowrap">
                      {entry.brandOrGroup}
                    </th>
                    <td className="px-4 py-3 font-medium text-fanta-dark">
                      {entry.reason}
                    </td>
                    <td className="px-4 py-3 text-ink-muted">
                      {entry.justification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Metodyka i rozbieżności */}
      <section
        id="metodyka"
        aria-labelledby="metodyka-heading"
        className="scroll-mt-20 border-b border-line bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-ink pb-5">
            <h2
              id="metodyka-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Metodyka porównania i wykryte rozbieżności
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">
              Zestawienie nie stosuje arbitralnej punktacji ani wag - porównanie opiera się na
              jawnych parametrach promocji oraz regulaminach pożyczkodawców.
            </p>
          </div>

          <div className="mt-6 border border-fanta/50 bg-paper p-5 rounded-[2px]">
            <h3 className="font-display text-base font-bold text-ink">
              Istotne różnice w ofertach i regulaminach
            </h3>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              {DISCREPANCIES.map((d) => (
                <div key={d.brand} className="border border-line bg-white p-3 rounded-[2px]">
                  <dt className="font-bold text-ink">{d.brand}</dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">{d.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <details className="mt-6 border border-line bg-white rounded-[2px]">
            <summary className="px-5 py-3.5 text-sm font-bold text-ink hover:bg-paper">
              Rozwiń pełną listę kryteriów porównania ({METHODOLOGY_ITEMS.length} pozycji)
            </summary>
            <div className="overflow-x-auto border-t border-line">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-paper text-ink">
                    <th scope="col" className="px-4 py-2.5 font-bold">Parametr</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Dlaczego ma znaczenie</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Jak porównywać / uwagi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {METHODOLOGY_ITEMS.map((m) => (
                    <tr key={m.parameter} className="align-top">
                      <th scope="row" className="px-4 py-2.5 font-semibold text-ink">
                        {m.parameter}
                      </th>
                      <td className="px-4 py-2.5 text-ink-muted">{m.whyItMatters}</td>
                      <td className="px-4 py-2.5 text-ink-muted">{m.howToCompare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      {/* Źródła */}
      <section
        id="zrodla"
        aria-labelledby="zrodla-heading"
        className="scroll-mt-20 border-b border-line bg-paper py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-ink pb-5">
            <h2
              id="zrodla-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              Źródła oficjalne i regulaminy ({VERIFIED_SOURCES.length})
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Pełna lista zweryfikowanych dokumentów i stron pożyczkodawców z datą sprawdzenia.
            </p>
          </div>

          <details className="mt-6 border border-line bg-white rounded-[2px]">
            <summary className="px-5 py-3.5 text-sm font-bold text-ink hover:bg-paper">
              Pokaż wszystkie {VERIFIED_SOURCES.length} zweryfikowanych źródeł i linków do regulaminów
            </summary>
            <div className="overflow-x-auto border-t border-line">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-paper text-ink">
                    <th scope="col" className="px-4 py-2.5 font-bold">Marka</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Typ źródła</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Zakres potwierdzony</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Data</th>
                    <th scope="col" className="px-4 py-2.5 font-bold">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {VERIFIED_SOURCES.map((s) => (
                    <tr key={`${s.brand}-${s.url}`} className="align-top">
                      <th scope="row" className="px-4 py-2.5 font-semibold text-ink whitespace-nowrap">
                        {s.brand}
                      </th>
                      <td className="px-4 py-2.5 text-ink-muted whitespace-nowrap">{s.type}</td>
                      <td className="px-4 py-2.5 text-ink-muted">{s.confirms}</td>
                      <td className="px-4 py-2.5 font-mono text-ink-muted whitespace-nowrap">
                        {s.checkedAt}
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Otwórz źródło oficjalne: ${s.brand} - ${s.type}`}
                          className="font-medium text-cola underline hover:text-cola-dark"
                        >
                          Otwórz ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
