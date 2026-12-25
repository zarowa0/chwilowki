export interface FaqSubsection {
  heading: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  intro: string;
  subsections?: FaqSubsection[];
  note?: string;
}

/**
 * Ogólne pytania i odpowiedzi o promocjach 0% (stan na 25.12.2026).
 * Każde pytanie jako H3 w natywnym <details>, podsekcje jako H4, kotwice #faq-...
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-kiedy-0-procent',
    question: 'Kiedy pierwsza pożyczka faktycznie ma koszt 0 zł i RRSO 0%?',
    intro:
      'W zestawieniu 12 marek warunek 0% dotyczy wyłącznie spełnienia wymogów regulaminu promocji - zwykle pierwszej umowy u danego pożyczkodawcy, mieszczącej się w promocyjnym zakresie kwot i okresu, oraz terminowej spłaty całości zobowiązania. Pożyczkodawca ocenia zdolność kredytową indywidualnie.',
    subsections: [
      {
        heading: 'Minimalne kwoty i stałe progi promocyjne',
        body: 'Zakres darmowej promocji bywa węższy niż standardowy kalkulator pożyczkodawcy. W Oros, Kuki i Finbo warunek minimum 7 000 zł oraz limit pierwszej pożyczki 7 000 zł oznacza w praktyce darmowość wyłącznie dla kwoty 7 000 zł. W InstaFin darmowy zakres zaczyna się od 1 100 zł, a w Pożyczka Plus i Smart Pożyczka - od 2 100 zł.',
      },
      {
        heading: 'Dlaczego zawsze warto sprawdzić formularz umowy?',
        body: 'Przed zatwierdzeniem wniosku należy przeczytać formularz informacyjny i umowę dla konkretnej kwoty - tam znajduje się wiążące RRSO, całkowity koszt kredytu oraz ostateczny termin spłaty.',
      },
    ],
  },
  {
    id: 'faq-oplata-weryfikacyjna',
    question: 'Czy przy darmowej chwilówce występują opłaty weryfikacyjne lub usługi opcjonalne?',
    intro:
      'Całkowity koszt kredytu przy terminowej spłacie wynosi 0 zł. W większości serwisów tożsamość potwierdza się bezpłatnie przez logowanie do banku (np. Kontomatik lub usługa AIS), a część pożyczkodawców stosuje symboliczny przelew rejestracyjny.',
    subsections: [
      {
        heading: 'Logowanie do banku bez opłaty (0 zł)',
        body: 'InstaFin, Feniko, Smart Pożyczka, Pożyczka Plus, Provident naChwile, MiLoan i Rodzinne Pożyczki umożliwiają weryfikację rachunku online poprzez logowanie do bankowości elektronicznej (Kontomatik / AIS / TransactionLink) bez przelewu rejestracyjnego.',
      },
      {
        heading: 'Symboliczne przelewy rejestracyjne i pakiety opcjonalne',
        body: 'Oros, Kuki i Finbo wskazują opłatę rejestracyjną 0,01 zł z własnego konta. Vivigo podaje 0,01 zł zwykłym przelewem lub 1 zł przez Autopay (ze zwrotem opłaty). Wonga udostępnia przelew 0,10 zł lub logowanie do bankowości online. W InstaFin występuje opcjonalny pakiet Chroń PESEL za 100 zł - jego zakup nie wpływa na decyzję kredytową.',
      },
    ],
  },
  {
    id: 'faq-rozbieznosci-regulaminow',
    question: 'Na jakie różnice w regulaminach i stronach ofert warto zwrócić uwagę?',
    intro:
      'Oficjalne regulaminy promocji i strony produktów zawierają istotne szczegóły, które nie zawsze widać w skróconych hasłach reklamowych.',
    subsections: [
      {
        heading: 'Feniko oraz Rodzinne Pożyczki',
        body: 'Dla Feniko dedykowana strona promocji i regulamin określają zakres 300-3 000 zł na 61 dni, choć na części innych podstron pojawiają się kwoty do 5 000 zł - wiążąca jest zawsze kwota w formularzu umowy. W przypadku Rodzinnych Pożyczek regulamin I Edycji obowiązuje do 31.12.2026.',
      },
      {
        heading: 'Provident naChwile i dokumenty dochodowe',
        body: 'Strona produktu Provident naChwile wymienia oprócz dowodu osobistego i rachunku bankowego także możliwość wymagania dokumentu potwierdzającego dochody. Również Feniko wskazuje wymóg udokumentowanego stałego dochodu.',
      },
    ],
  },
  {
    id: 'faq-utrata-promocji',
    question: 'Co dzieje się w przypadku opóźnienia w spłacie lub utraty promocji 0%?',
    intro:
      'W regulaminach ujętych marek niedotrzymanie terminu spłaty prowadzi do anulowania rabatu promocyjnego oraz naliczenia standardowych kosztów umownych i ewentualnych odsetek za opóźnienie.',
    subsections: [
      {
        heading: 'Przykłady z regulaminów i formularzy',
        body: 'Dla 7 000 zł / 30 dni w Oros, Kuki i Finbo standardowy przykład kosztu wynosi 840,90 zł (do spłaty 7 840,90 zł, RRSO 297,58%). Dla 8 000 zł / 30 dni w Pożyczka Plus przykład standardowy wskazuje do spłaty 8 960,91 zł (koszt 960,91 zł, RRSO 297,52%). Dla Rodzinnych Pożyczek formularz dla 3 000 zł / 61 dni po przekroczeniu terminu wskazuje 422,84 zł kosztu (łącznie 3 422,84 zł, RRSO 120%).',
      },
    ],
    note: 'Przykłady mają charakter informacyjny i pochodzą z dokumentów sprawdzonych 25.12.2026.',
  },
  {
    id: 'faq-posrednicy-a-bezposredni',
    question: 'Czym różni się pożyczkodawca bezpośredni od pośrednika lub agregatora?',
    intro:
      'Pożyczkodawca bezpośredni sam udziela pożyczki na własny rachunek (InstaFin, Feniko, Wonga, Vivigo, Provident naChwile, MiLoan, Rodzinne Pożyczki). Część marek działa z udziałem operatora lub pośrednika (Fincapital dla Oros, Kuki i Finbo; Aventus Group dla Smart Pożyczka i Pożyczka Plus).',
    subsections: [
      {
        heading: 'Dlaczego 8 serwisów pośredniczących jest w osobnej sekcji?',
        body: 'Serwisy takie jak Modna Pożyczka, OnlinePożyczka.pl, SolCredit, Finpug, Crezu, Cashtero, Zaimoo oraz Payto nie gwarantują własnej pożyczki 0%. Przekazują wniosek do partnerów, więc finalny kredytodawca i koszt zależą dopiero od otrzymanej oferty.',
      },
    ],
  },
  {
    id: 'faq-dlaczego-wykluczono',
    question: 'Dlaczego część znanych firm nie znalazła się w głównym zestawieniu 0%?',
    intro:
      'Do głównego katalogu nie włączono produktów, które nie spełniają ścisłej definicji bezkosztowej chwilówki przelewowej 0% (RRSO 0% przy terminowej spłacie).',
    subsections: [
      {
        heading: 'Powody wyłączeń',
        body: 'Wykluczono m.in. Creditstar (0% odsetek, ale występują prowizja i koszty całkowite), karty i limity odnawialne (Netcredit, Halvo, Cardina, AXI-card), produkty ratalne (Wonga na Raty), oferty płatne od pierwszej umowy (EasyPLN, Ekspres Pożyczka, Wandoo/Avinto, AvaFin/Extra Portfel) oraz Letocredit (0,01%, a nie RRSO 0%).',
      },
    ],
  },
  {
    id: 'faq-linki-sponsored',
    question: 'Jak działają przyciski "Strona pożyczki" (linki sponsored)?',
    intro:
      'Przyciski "Strona pożyczki" oznaczone atrybutem rel="sponsored nofollow" są miejscem na linki partnerskie i prowadzą do oficjalnych adresów ofert pożyczkodawców.',
    subsections: [
      {
        heading: 'Brak oceny punktowej i neutralność zestawienia',
        body: 'W zestawieniu celowo nie nadano punktów ani pozycji 1-12. Obecność w katalogu nie stanowi indywidualnej rekomendacji ani porady finansowej.',
      },
    ],
  },
];
