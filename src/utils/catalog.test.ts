import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DISCREPANCIES,
  EXCLUDED_ENTRIES,
  INTERMEDIARIES,
  METHODOLOGY_ITEMS,
  VERIFIED_OFFERS,
  VERIFIED_SOURCES,
} from '../data/catalog';
import { FAQ_ITEMS } from '../data/faq';
import { BRAND_FAQS } from '../data/brandFaqs';
import {
  DEFAULT_CATALOG_FILTERS,
  filterOffers,
  formatAgeBounds,
  formatPlnOrEmpty,
  formatPromoRange,
  formatVerificationFee,
  getBrandInitials,
  normalizePathname,
  parseFaqHash,
  resolveBrandFaqTarget,
  sortOffers,
} from './catalog';

const FORBIDDEN_RE =
  /tablic|niepotwierdz|nieustalon|brak potwierdz|nie sprawdzono|nie znaleziono|do weryfikacji w umowie|przed publikacj|arkusz|xlsx|jak ujmować|niepewn|brak danych|niezweryfikow|puste pole|w tym przeglądzie|pozostawiono puste|nie potwierdz|oficjalnych dokumentów/i;

const TYPOGRAPHY_RE = /[—–„”]/;

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|css|html)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

test('catalog and brand FAQs have complete counts and unique IDs', () => {
  assert.equal(VERIFIED_OFFERS.length, 12);
  assert.equal(INTERMEDIARIES.length, 8);
  assert.equal(EXCLUDED_ENTRIES.length, 8);
  assert.equal(VERIFIED_SOURCES.length, 27);
  assert.equal(METHODOLOGY_ITEMS.length, 16);
  assert.equal(FAQ_ITEMS.length, 7);

  assert.equal(BRAND_FAQS.length, 11);
  const allIds = new Set<string>();
  let totalQuestions = 0;
  let totalSources = 0;
  for (const chapter of BRAND_FAQS) {
    assert.equal(chapter.items.length, 10, `Expected 10 Q&As for ${chapter.brand}`);
    assert.ok(chapter.sources.length >= 2, `Expected official sources for ${chapter.brand}`);
    for (const s of chapter.sources) {
      assert.match(s.url, /^https:\/\//);
      totalSources++;
    }
    for (const item of chapter.items) {
      assert.ok(item.id.startsWith(`faq-${chapter.offerId}-`), `Bad anchor id: ${item.id}`);
      assert.ok(!allIds.has(item.id), `Duplicate anchor id: ${item.id}`);
      allIds.add(item.id);
      totalQuestions++;
    }
  }
  assert.equal(totalQuestions, 110);
  assert.equal(totalSources, 41);
});

test('no forbidden table/missing-data/unconfirmed wording in public data', () => {
  const payload = JSON.stringify({
    DISCREPANCIES,
    EXCLUDED_ENTRIES,
    INTERMEDIARIES,
    METHODOLOGY_ITEMS,
    VERIFIED_OFFERS,
    VERIFIED_SOURCES,
    FAQ_ITEMS,
    BRAND_FAQS,
  });
  const match = payload.match(FORBIDDEN_RE);
  assert.equal(match, null, `Found forbidden phrasing: ${match?.[0]}`);
});

test('no em-dashes, en-dashes, curly quotes, or "oficjalnych dokumentów" in src/ and index.html', () => {
  const files = [...collectSourceFiles('src'), 'index.html'].filter(
    (f) => !f.endsWith('catalog.test.ts'),
  );
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const typoMatch = content.match(TYPOGRAPHY_RE);
    assert.equal(typoMatch, null, `Found forbidden typography char "${typoMatch?.[0]}" in ${file}`);
    assert.doesNotMatch(
      content,
      /oficjalnych dokumentów|na podstawie oficjalnych/i,
      `Found forbidden "oficjalnych dokumentów" phrasing in ${file}`,
    );
  }
});

test('filterOffers filters by model, term, bank-login fee, paid transfer, and search query', () => {
  const direct = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, model: 'direct' });
  assert.equal(direct.length, 7);

  const inter = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, model: 'intermediary' });
  assert.equal(inter.length, 5);

  const term65 = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, term: '65' });
  assert.equal(term65.length, 1);
  assert.equal(term65[0].brand, 'Smart Pożyczka');

  const zeroBank = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, fee: 'zeroBankLogin' });
  assert.equal(zeroBank.length, 7);
  assert.ok(zeroBank.every((o) => o.verificationFee === 0));

  const paidTransfer = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, fee: 'paidTransfer' });
  assert.equal(paidTransfer.length, 5);
  assert.ok(paidTransfer.every((o) => o.verificationFee !== null && o.verificationFee > 0));

  const searchFincapital = filterOffers(VERIFIED_OFFERS, { ...DEFAULT_CATALOG_FILTERS, query: 'fincapital' });
  assert.deepEqual(
    searchFincapital.map((o) => o.brand),
    ['Oros', 'Kuki', 'Finbo'],
  );
});

test('sortOffers keeps null minPromoAmount at the end and orders fees ascending from 0 zł', () => {
  const byMin = sortOffers(VERIFIED_OFFERS, 'minAsc');
  assert.equal(byMin[0].minPromoAmount, 100);
  assert.equal(byMin[byMin.length - 1].minPromoAmount, null);
  assert.equal(byMin[byMin.length - 2].minPromoAmount, null);

  const byFee = sortOffers(VERIFIED_OFFERS, 'feeAsc');
  assert.equal(byFee[0].verificationFee, 0);
  assert.equal(byFee[byFee.length - 1].verificationFee, 0.1);

  const byMax = sortOffers(VERIFIED_OFFERS, 'maxDesc');
  assert.equal(byMax[0].maxPromoAmount, 8000);
});

test('formatters omit empty values cleanly and resolve brand FAQ hashes', () => {
  assert.equal(formatPlnOrEmpty(null), '');
  assert.equal(formatVerificationFee(null), '');
  assert.equal(formatVerificationFee(0), '0 zł');
  assert.equal(formatVerificationFee(0.01), '0,01 zł');
  assert.equal(formatVerificationFee(0.1), '0,10 zł');
  assert.equal(formatPromoRange(7000, 7000), 'tylko 7 000 zł');
  assert.equal(formatPromoRange(null, 3000), 'do 3 000 zł');
  assert.equal(formatPromoRange(1100, 5000), '1 100-5 000 zł');
  assert.equal(formatAgeBounds(18, null), 'od 18 lat');
  assert.equal(formatAgeBounds(18, 78), '18-78 lat');

  assert.equal(getBrandInitials('Smart Pożyczka'), 'SP');
  assert.equal(parseFaqHash('#faq-kuki-5'), 'faq-kuki-5');
  assert.equal(normalizePathname('/regulamin/'), '/regulamin');

  const ids = BRAND_FAQS.map((b) => b.offerId);
  assert.deepEqual(resolveBrandFaqTarget('#faq-marka-kuki', ids), {
    brandOfferId: 'kuki',
    questionId: null,
  });
  assert.deepEqual(resolveBrandFaqTarget('#faq-smart-pozyczka-4', ids), {
    brandOfferId: 'smart-pozyczka',
    questionId: 'faq-smart-pozyczka-4',
  });
  assert.deepEqual(resolveBrandFaqTarget('#faq-kiedy-0-procent', ids), {
    brandOfferId: null,
    questionId: 'faq-kiedy-0-procent',
  });
});
