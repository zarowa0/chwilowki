import { CATALOG_META, type VerifiedOffer } from '../data/catalog';
import { formatPlnOrEmpty } from '../utils/catalog';

interface CostComparisonProps {
  offers: VerifiedOffer[];
}

export function CostComparison({ offers }: CostComparisonProps) {
  return (
    <section
      id="koszty"
      aria-labelledby="koszty-heading"
      className="scroll-mt-20 border-b border-line bg-paper py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-ink pb-5">
          <h2
            id="koszty-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            Koszty: terminowa spłata vs. utrata promocji i kolejna pożyczka
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">
            Przykłady reprezentatywne z dokumentów ofertowych (stan na {CATALOG_META.dataAsOfPl}).
            Przedstawione liczby mają charakter informacyjny i nie stanowią indywidualnej oferty.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto border border-line bg-white rounded-[2px]">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-ink bg-paper text-ink">
                <th scope="col" className="px-4 py-3 font-bold">Marka</th>
                <th scope="col" className="px-4 py-3 font-bold">Przykład 0% (terminowo)</th>
                <th scope="col" className="px-4 py-3 font-bold">Weryfikacja / opłata rejestracyjna</th>
                <th scope="col" className="px-4 py-3 font-bold">Koszt po utracie 0%</th>
                <th scope="col" className="px-4 py-3 font-bold">Kolejna / standardowa pożyczka (RRSO)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {offers.map((offer) => {
                const lossDisplay =
                  offer.costs.afterPromoLossCost !== null
                    ? Number.isFinite(Number(offer.costs.afterPromoLossCost))
                      ? formatPlnOrEmpty(Number(offer.costs.afterPromoLossCost), 2)
                      : offer.costs.afterPromoLossCost
                    : '';

                return (
                  <tr key={offer.id} className="align-top hover:bg-paper/50">
                    <th scope="row" className="px-4 py-3 font-display text-sm font-bold text-ink whitespace-nowrap">
                      {offer.brand}
                    </th>
                    <td className="px-4 py-3 tabular-nums">
                      {offer.costs.promoAmount !== null && offer.costs.promoDays !== null && (
                        <div className="font-mono font-semibold text-ink whitespace-nowrap">
                          {formatPlnOrEmpty(offer.costs.promoAmount)} / {offer.costs.promoDays} dni
                        </div>
                      )}
                      {(offer.costs.promoCost !== null || offer.costs.promoRrso) && (
                        <div className="mt-0.5 text-sprite-dark font-medium whitespace-nowrap">
                          {offer.costs.promoCost !== null && (
                            <>Koszt: {formatPlnOrEmpty(offer.costs.promoCost)}</>
                          )}
                          {offer.costs.promoCost !== null && offer.costs.promoRrso && ' · '}
                          {offer.costs.promoRrso && <>RRSO {offer.costs.promoRrso}</>}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink-muted max-w-[230px]">
                      {offer.costs.verificationFeeNote ?? ''}
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-fanta-dark whitespace-nowrap">
                      {lossDisplay}
                    </td>
                    <td className="px-4 py-3 text-ink-muted max-w-[260px]">
                      {offer.costs.standardRrso ?? ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          Uwaga: przy utracie promocji dla Pożyczka Plus podano łączną kwotę do spłaty
          (8 960,91 zł dla 8 000 zł / 30 dni; koszt standardowy 960,91 zł), a dla Oros, Kuki
          i Finbo - sam koszt kredytu (840,90 zł dla 7 000 zł / 30 dni).
        </p>
      </div>
    </section>
  );
}
