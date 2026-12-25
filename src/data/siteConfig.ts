/**
 * Centralna konfiguracja serwisu oraz dane właściciela / administratora.
 * Zmień poniższe pola przed publikacją strony - aktualizują się automatycznie
 * w Regulaminie, na końcu Polityki prywatności, w Polityce cookies,
 * na stronie Kontakt oraz w stopce.
 */
export const SITE_CONFIG = {
  brandName: 'KosztPożyczek',
  domain: 'https://twoja-domena.pl',
  lastUpdated: '25 grudnia 2026 r.',
  effectiveDate: '[WSTAW DATĘ OBOWIĄZYWANIA, NP. 01.01.2027]',
  owner: {
    legalName: '[WSTAW NAZWĘ FIRMY LUB IMIĘ I NAZWISKO WŁAŚCICIELA]',
    street: '[WSTAW ULICĘ I NUMER]',
    city: '[WSTAW KOD POCZTOWY I MIEJSCOWOŚĆ]',
    country: 'Polska',
    nip: '[WSTAW NIP - JEŚLI DOTYCZY]',
    regon: '[WSTAW REGON / KRS - JEŚLI DOTYCZY]',
    email: '[WSTAW ADRES E-MAIL, NP. kontakt@twoja-domena.pl]',
    privacyEmail: '[WSTAW ADRES E-MAIL DO SPRAW RODO]',
    phone: '[WSTAW NUMER TELEFONU - OPCJONALNIE]',
    contactHours: '[WSTAW GODZINY KONTAKTU, NP. pn.-pt. 9:00-17:00]',
  },
} as const;
