import type { VerifiedOffer } from '../data/catalog';

export type SortOption =
  | 'default'
  | 'nameAsc'
  | 'maxDesc'
  | 'minAsc'
  | 'termDesc'
  | 'repeatDesc'
  | 'feeAsc';

export type ModelFilter = 'all' | 'direct' | 'intermediary';
export type FeeFilter = 'all' | 'zeroBankLogin' | 'paidTransfer';
export type TermFilter = 'all' | '30' | '61' | '65';
export type MaxAmountFilter = 'all' | 'upTo3000' | 'upTo5000' | 'upTo6000' | 'over6000';

export interface CatalogFilters {
  query: string;
  model: ModelFilter;
  maxAmount: MaxAmountFilter;
  term: TermFilter;
  fee: FeeFilter;
  onlyNoIncomeDoc: boolean;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilters = {
  query: '',
  model: 'all',
  maxAmount: 'all',
  term: 'all',
  fee: 'all',
  onlyNoIncomeDoc: false,
};

export function filterOffers(offers: VerifiedOffer[], filters: CatalogFilters): VerifiedOffer[] {
  const q = filters.query.trim().toLowerCase();

  return offers.filter((offer) => {
    if (q) {
      const hay = [
        offer.brand,
        offer.product,
        offer.legalLender,
        offer.operator,
        offer.model,
        offer.tableNote ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (filters.model === 'direct' && !offer.isDirectModel) return false;
    if (filters.model === 'intermediary' && offer.isDirectModel) return false;

    if (filters.maxAmount === 'upTo3000' && (offer.maxPromoAmount === null || offer.maxPromoAmount > 3000)) return false;
    if (filters.maxAmount === 'upTo5000' && (offer.maxPromoAmount === null || offer.maxPromoAmount > 5000)) return false;
    if (filters.maxAmount === 'upTo6000' && (offer.maxPromoAmount === null || offer.maxPromoAmount > 6000)) return false;
    if (filters.maxAmount === 'over6000' && (offer.maxPromoAmount === null || offer.maxPromoAmount <= 6000)) return false;

    if (filters.term === '30' && offer.promoTermDays !== 30) return false;
    if (filters.term === '61' && offer.promoTermDays !== 61) return false;
    if (filters.term === '65' && offer.promoTermDays !== 65) return false;

    if (filters.fee === 'zeroBankLogin' && offer.verificationFee !== 0) return false;
    if (filters.fee === 'paidTransfer' && (offer.verificationFee === null || offer.verificationFee <= 0)) return false;

    if (filters.onlyNoIncomeDoc && offer.requirements.requiresIncomeDoc) return false;

    return true;
  });
}

export function sortOffers(offers: VerifiedOffer[], sortBy: SortOption): VerifiedOffer[] {
  const copy = [...offers];

  copy.sort((a, b) => {
    switch (sortBy) {
      case 'nameAsc':
        return a.brand.localeCompare(b.brand, 'pl');
      case 'maxDesc':
        return (b.maxPromoAmount ?? -1) - (a.maxPromoAmount ?? -1) || a.brand.localeCompare(b.brand, 'pl');
      case 'minAsc':
        if (a.minPromoAmount === null && b.minPromoAmount === null) return a.brand.localeCompare(b.brand, 'pl');
        if (a.minPromoAmount === null) return 1;
        if (b.minPromoAmount === null) return -1;
        return a.minPromoAmount - b.minPromoAmount || a.brand.localeCompare(b.brand, 'pl');
      case 'termDesc':
        return (b.promoTermDays ?? -1) - (a.promoTermDays ?? -1) || a.brand.localeCompare(b.brand, 'pl');
      case 'repeatDesc':
        if (a.repeatLoanMax === null && b.repeatLoanMax === null) return a.brand.localeCompare(b.brand, 'pl');
        if (a.repeatLoanMax === null) return 1;
        if (b.repeatLoanMax === null) return -1;
        return b.repeatLoanMax - a.repeatLoanMax || a.brand.localeCompare(b.brand, 'pl');
      case 'feeAsc':
        if (a.verificationFee === null && b.verificationFee === null) return a.brand.localeCompare(b.brand, 'pl');
        if (a.verificationFee === null) return 1;
        if (b.verificationFee === null) return -1;
        return a.verificationFee - b.verificationFee || a.brand.localeCompare(b.brand, 'pl');
      case 'default':
      default:
        return 0;
    }
  });

  return copy;
}

export function formatPlnOrEmpty(amount: number | null, decimals = 0): string {
  if (amount === null) return '';
  const fixed = decimals > 0 ? amount.toFixed(decimals).replace('.', ',') : String(Math.round(amount));
  const [intPart, fracPart] = fixed.split(',');
  const spaced = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return fracPart !== undefined ? `${spaced},${fracPart} zł` : `${spaced} zł`;
}

export function formatPromoRange(min: number | null, max: number | null): string {
  if (min !== null && max !== null && min === max) {
    return `tylko ${formatPlnOrEmpty(max)}`;
  }
  if (min !== null && max !== null) {
    const minStr = Math.round(min).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const maxStr = Math.round(max).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${minStr}-${maxStr} zł`;
  }
  if (max !== null) {
    return `do ${formatPlnOrEmpty(max)}`;
  }
  return '';
}

export function formatAgeBounds(min: number | null, max: number | null): string {
  if (min !== null && max !== null) {
    return `${min}-${max} lat`;
  }
  if (min !== null) {
    return `od ${min} lat`;
  }
  if (max !== null) {
    return `do ${max} lat`;
  }
  return '';
}

export function formatVerificationFee(fee: number | null): string {
  if (fee === null) return '';
  if (fee === 0) return '0 zł';
  return formatPlnOrEmpty(fee, 2);
}

export function formatTermDisplay(offer: Pick<VerifiedOffer, 'promoTermDays' | 'promoTermLabel'>): string {
  if (offer.promoTermLabel.toLowerCase().startsWith('do ')) {
    return `do ${offer.promoTermDays} dni`;
  }
  return offer.promoTermDays !== null ? `${offer.promoTermDays} dni` : offer.promoTermLabel;
}

export function getBrandInitials(brand: string): string {
  const words = brand.replace(/[^A-Za-zÀ-ž0-9\s]/g, ' ').trim().split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return brand.slice(0, 2).toUpperCase();
}

export function parseFaqHash(hash: string): string | null {
  if (!hash) return null;
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned.startsWith('faq-')) return null;
  return cleaned;
}

export function resolveBrandFaqTarget(
  hash: string,
  offerIds: Iterable<string>,
): { brandOfferId: string | null; questionId: string | null } {
  const id = parseFaqHash(hash);
  if (!id) return { brandOfferId: null, questionId: null };

  if (id.startsWith('faq-marka-')) {
    const slug = id.slice('faq-marka-'.length);
    for (const offerId of offerIds) {
      if (slug === offerId) {
        return { brandOfferId: offerId, questionId: null };
      }
    }
  }

  for (const offerId of offerIds) {
    const prefix = `faq-${offerId}-`;
    if (id.startsWith(prefix)) {
      return { brandOfferId: offerId, questionId: id };
    }
  }

  return { brandOfferId: null, questionId: id };
}

export function normalizePathname(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}
