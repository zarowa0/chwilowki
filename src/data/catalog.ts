/**
 * Katalog ofert krótkoterminowych pożyczek 0% (stan na 25.12.2026).
 * Zestawienie parametrów ofert z regulaminów pożyczkodawców i bazy FAQ.
 */

export interface VerifiedOffer {
  id: string;
  brand: string;
  product: string;
  offerUrl: string;
  legalLender: string;
  operator: string;
  model: string;
  isDirectModel: boolean;
  status: string;
  minPromoAmount: number | null;
  maxPromoAmount: number | null;
  promoTermLabel: string;
  promoTermDays: number | null;
  installments: number | null;
  promoRrso: string;
  promoCost: number | null;
  exampleAmount: number | null;
  exampleTermDays: number | null;
  examplePayable: number | null;
  verificationFee: number | null;
  optionalServices: string | null;
  repeatLoanMax: number | null;
  repeatRrso: string | null;
  conditionZero: string;
  delayConsequence: string;
  tableNote: string | null;
  primarySourceUrl: string;
  regulationUrl: string;
  requirements: {
    ageMin: number | null;
    ageMax: number | null;
    citizenship: string | null;
    idDocument: string | null;
    bankAccount: string | null;
    verificationMethod: string | null;
    incomeDocs: string | null;
    requiresIncomeDoc: boolean;
    creditworthiness: string | null;
    registries: string | null;
    peselBlock: string | null;
    activeLoanLimit: string | null;
    channel: string | null;
    hours: string | null;
    payoutTime: string | null;
    repaymentMethod: string | null;
    earlyRepayment: string | null;
    notes: string | null;
    sourceUrl: string | null;
  };
  costs: {
    promoAmount: number | null;
    promoDays: number | null;
    promoCost: number | null;
    promoTotal: number | null;
    promoRrso: string | null;
    promoBasis: string | null;
    afterPromoLossCost: string | null;
    verificationFeeNote: string | null;
    standardAmount: string | null;
    standardDays: number | null;
    standardCost: number | null;
    standardRrso: string | null;
    delayOutcome: string | null;
    sourceUrl: string | null;
  };
}

export interface IntermediaryEntry {
  id: string;
  name: string;
  type: string;
  tableDeclaration: string;
  guaranteesOwnZero: string;
  description: string;
  notes: string;
  usageNote: string;
  url: string;
}

export interface ExcludedEntry {
  id: string;
  brandOrGroup: string;
  reason: string;
  justification: string;
}

export interface SourceEntry {
  brand: string;
  type: string;
  url: string;
  confirms: string;
  checkedAt: string;
}

export interface MethodologyEntry {
  parameter: string;
  whyItMatters: string;
  howToCompare: string;
}

export interface DiscrepancyEntry {
  brand: string;
  detail: string;
}

export const CATALOG_META = {
  title: "Ranking darmowych chwilówek",
  dataAsOf: "2026-12-25",
  dataAsOfPl: "25.12.2026",
  importantNotice: "WAŻNE: Promocja 0% obowiązuje wyłącznie po spełnieniu warunków regulaminu (zwykle pierwsza pożyczka i terminowa spłata). Pożyczkodawca ocenia zdolność kredytową indywidualnie. Porównuj łączny koszt zobowiązania oraz metodę weryfikacji tożsamości.",
  noScoringNotice: "Nie nadajemy punktów ani pozycji rankingowych - kolejność domyślna ma wyłącznie charakter porządkowy, a ofertę można filtrować i sortować według własnych kryteriów.",
} as const;

export const DISCREPANCIES: DiscrepancyEntry[] = [
  {
    "brand": "Feniko",
    "detail": "Regulamin: 300-3 000 zł / 61 dni, a nie 5 000 zł w darmowej promocji."
  },
  {
    "brand": "InstaFin",
    "detail": "Darmowy zakres zaczyna się od 1 100 zł; niższe kwoty są poza promocją 0%."
  },
  {
    "brand": "Oros / Kuki / Finbo",
    "detail": "Warunek minimum 7 000 zł i pierwsza maksymalna kwota 7 000 zł oznacza de facto darmowość tylko dla 7 000 zł."
  },
  {
    "brand": "Provident",
    "detail": "Strona produktu wymienia dokument potwierdzający dochody - nie jest to wyłącznie dowód osobisty."
  },
  {
    "brand": "Rodzinne Pożyczki",
    "detail": "Regulamin I Edycji wskazuje ważność do 31.12.2026 - wymaga ponownego sprawdzenia od 01.01.2027."
  }
];

export const VERIFIED_OFFERS: VerifiedOffer[] = [
  {
    "id": "instafin",
    "brand": "InstaFin",
    "product": "Pierwsza pożyczka promocyjna",
    "offerUrl": "https://instafin.pl/",
    "legalLender": "INSTAFIN Sp. z o.o. (KRS 0001155038)",
    "operator": "Wniosek przez serwis InstaFin; regulamin nie wskazuje zewnętrznego pośrednika w ofercie",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna wg regulaminu od 01.09.2026; do odwołania",
    "minPromoAmount": 1100,
    "maxPromoAmount": 5000,
    "promoTermLabel": "do 30 (regulamin podaje limit maksymalny)",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 5000,
    "exampleTermDays": 30,
    "examplePayable": 5000,
    "verificationFee": 0,
    "optionalServices": "Pakiet Chroń PESEL 100 zł - opcjonalny, nie jest kosztem pożyczki; zakup nie wpływa na decyzję",
    "repeatLoanMax": 9000,
    "repeatRrso": "297,54% (przykład reprezentatywny dla 1 000 zł / 30 dni)",
    "conditionZero": "Pierwsza pożyczka w serwisie, wcześniej bez pożyczki promocyjnej; kwota wypłacona 1100-5000 zł; spłata najpóźniej w dniu wskazanym w umowie",
    "delayConsequence": "Rabat 100% prowizji i odsetek jest anulowany; wracają standardowe koszty oraz mogą dojść odsetki za opóźnienie",
    "tableNote": "Aktualny regulamin promocji obejmuje darmowy zakres 1 100-5 000 zł na maksymalnie 30 dni.",
    "primarySourceUrl": "https://instafin.pl/",
    "regulationUrl": "https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf",
    "requirements": {
      "ageMin": 20,
      "ageMax": 75,
      "citizenship": "Obywatelstwo polskie lub karta stałego pobytu (wg warunków serwisu)",
      "idDocument": "Dowód osobisty; dla cudzoziemców paszport i dokument pobytowy",
      "bankAccount": "Własny rachunek bankowy",
      "verificationMethod": "Aktywna bankowość / potwierdzenie rachunku; wniosek online",
      "incomeDocs": "Bez standardowego zaświadczenia; deklaracja dochodu i pozytywna ocena",
      "requiresIncomeDoc": false,
      "creditworthiness": "Ocena zdolności i ryzyka; sprawdzenie baz kredytowych",
      "registries": "BIK oraz bazy informacji gospodarczej",
      "peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Wniosek 24/7; obsługa klienta Pn-Pt 8:00-17:00",
      "payoutTime": "Po pozytywnej decyzji przelew ekspresowy; czas zależny od banku",
      "repaymentMethod": "Przelew na rachunek zgodnie z umową",
      "earlyRepayment": "Możliwa; szczegóły umowy",
      "notes": "Sprawdź, czy pakiet Chroń PESEL jest niezaznaczony - opcjonalny 100 zł",
      "sourceUrl": "https://instafin.pl/"
    },
    "costs": {
      "promoAmount": 5000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 5000,
      "promoRrso": "0%",
      "promoBasis": "100% rabatu na prowizję i odsetki przy terminowej spłacie",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0 zł - logowanie do banku (opcjonalnie: Chroń PESEL 100 zł)",
      "standardAmount": "1000",
      "standardDays": 30,
      "standardCost": 120.12,
      "standardRrso": "297,54% (przykład reprezentatywny z 05.03.2026)",
      "delayOutcome": "Promocja anulowana po spóźnieniu; do zapłaty koszty standardowe i odsetki",
      "sourceUrl": "https://instafin.pl/"
    }
  },
  {
    "id": "feniko",
    "brand": "Feniko",
    "product": "Pierwsza pożyczka jednoratalna",
    "offerUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
    "legalLender": "Feniko Finanse Sp. z o.o. (KRS 0000752082)",
    "operator": "Sprzedaż przez stronę Feniko / kanał telefoniczny",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna w ofercie online",
    "minPromoAmount": 300,
    "maxPromoAmount": 3000,
    "promoTermLabel": "61",
    "promoTermDays": 61,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 3000,
    "exampleTermDays": 61,
    "examplePayable": 3000,
    "verificationFee": 0,
    "optionalServices": null,
    "repeatLoanMax": 7000,
    "repeatRrso": null,
    "conditionZero": "Nowy pożyczkobiorca, pierwsza umowa; kwota 300-3000 zł (wielokrotność 100 zł), dokładnie 61 dni; pozytywna ocena zdolności kredytowej; dochód nieobciążony egzekucją",
    "delayConsequence": "Warunki promocyjne mogą zostać anulowane; do zapłaty wracają koszty z umowy oraz odsetki za opóźnienie",
    "tableNote": "Dedykowana strona promocji i regulamin wskazują zakres 300-3 000 zł na 61 dni; na części podstron pojawiają się inne limity (do 5 000 zł) - wiążącą kwotę pokazuje formularz umowy.",
    "primarySourceUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
    "regulationUrl": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Obywatelstwo polskie lub prawo pobytu i miejsce zamieszkania w Polsce",
      "idDocument": "Dowód osobisty; PESEL i dane identyfikacyjne",
      "bankAccount": "Aktywne osobiste konto bankowe; preferowana wypłata także przez GIRO",
      "verificationMethod": "Weryfikacja danych/rachunku; online lub telefon",
      "incomeDocs": "Udokumentowany stały dochód (np. umowa o pracę, zlecenie, dzieło, emerytura lub renta)",
      "requiresIncomeDoc": true,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej; brak egzekucji dochodu i przesłanek upadłości",
      "registries": "BIK, KRD, ERIF, CRIF, KBIG - wg materiałów serwisu",
      "peselBlock": "Wymagane dane PESEL; aktualne zastrzeżenie może blokować wniosek - sprawdzić w formularzu",
      "activeLoanLimit": null,
      "channel": "Online oraz kanał telefoniczny",
      "hours": "Wniosek online lub telefoniczny",
      "payoutTime": "Wypłata nawet w kilkanaście minut po decyzji (deklaracja strony)",
      "repaymentMethod": "Jednorazowo po 61 dniach",
      "earlyRepayment": "Możliwa; sprawdzić umowę",
      "notes": "Regulamin wskazuje 300-3000 zł i 61 dni; strona wymaga dokumentowanego dochodu",
      "sourceUrl": "https://feniko.pl/pierwsza-pozyczka-za-darmo"
    },
    "costs": {
      "promoAmount": 3000,
      "promoDays": 61,
      "promoCost": 0,
      "promoTotal": 3000,
      "promoRrso": "0%",
      "promoBasis": "Przykład promo zgodny z limitem regulaminu",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
      "standardAmount": null,
      "standardDays": null,
      "standardCost": null,
      "standardRrso": null,
      "delayOutcome": "Koszty umowne i odsetki za opóźnienie; trzeba sprawdzić aktualną umowę",
      "sourceUrl": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf"
    }
  },
  {
    "id": "smart-pozyczka",
    "brand": "Smart Pożyczka",
    "product": "Pierwsza pożyczka za darmo",
    "offerUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
    "legalLender": "LTU Finance Sp. z o.o. (KRS 0000611492; RIP000405)",
    "operator": "Aventus Group Sp. z o.o. obsługuje profil klienta i przesyła wniosek",
    "model": "Pożyczkodawca + obsługa przez pośrednika",
    "isDirectModel": false,
    "status": "Aktywna wg regulaminu od 01.10.2026; do odwołania",
    "minPromoAmount": 2100,
    "maxPromoAmount": 8000,
    "promoTermLabel": "65",
    "promoTermDays": 65,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 8000,
    "exampleTermDays": 65,
    "examplePayable": 8000,
    "verificationFee": 0,
    "optionalServices": "Weryfikacja przez Kontomatik bez opłaty rejestracyjnej (opcjonalnie przelew 0,01 zł)",
    "repeatLoanMax": 20000,
    "repeatRrso": "297,52% w przykładzie kolejnej pożyczki 8000 zł/30 dni na stronie",
    "conditionZero": "Pierwsza pożyczka promocyjna, wypłacona kwota 2100-8000 zł, maks. 65 dni, terminowa spłata; pozytywna ocena zdolności; brak niespłaconych zobowiązań wobec pożyczkodawcy i zaległości >6 miesięcy w innych zobowiązaniach; PESEL nie może być zastrzeżony",
    "delayConsequence": "Promocja ulega anulowaniu; naliczane są koszty określone w umowie i odsetki za opóźnienie",
    "tableNote": "Zakres 2100-8000 zł i 65 dni potwierdzony; operator/pośrednik Aventus Group, prawny pożyczkodawca LTU Finance.",
    "primarySourceUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
    "regulationUrl": "https://admin.smartpozyczka.pl/images/Dokumenty/Pierwsza_Pozyczka_Za_Darmo_SMART_LTU.pdf",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Osoba fizyczna/konsument; warunki rezydencji sprawdzić w umowie",
      "idDocument": "Dowód osobisty",
      "bankAccount": "Własne konto bankowe z dostępem do bankowości online",
      "verificationMethod": "Kontomatik / natychmiastowa weryfikacja bankowa",
      "incomeDocs": "Dane dochodowe z oświadczenia; przy niewystarczających danych może być wymagane potwierdzenie dokumentami",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności; brak niespłaconych zobowiązań wobec pożyczkodawcy; brak zaległości >6 miesięcy w innych zobowiązaniach",
      "registries": "Weryfikacja przez zaufanych dostawców i rejestry; dokładna lista w tym regulaminie niepełna",
      "peselBlock": "PESEL nie może figurować jako zastrzeżony w dniu rozpatrzenia",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Wniosek online; serwis i rejestracja elektroniczna",
      "payoutTime": "Szybka wypłata po akceptacji; brak gwarantowanego SLA w źródle",
      "repaymentMethod": "Jednorazowo po 65 dniach",
      "earlyRepayment": "Możliwa; umowa",
      "notes": "W regulaminie LTU Finance; profil klienta i przekazanie wniosku przez Aventus Group",
      "sourceUrl": "https://smartpozyczka.pl/jak-to-dziala/jak-pozyczac/"
    },
    "costs": {
      "promoAmount": 8000,
      "promoDays": 65,
      "promoCost": 0,
      "promoTotal": 8000,
      "promoRrso": "0%",
      "promoBasis": "Przykład 8000 zł/65 dni zgodny z zakresem promocyjnym",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0 zł - logowanie do banku (Kontomatik; alternatywnie przelew 0,01 zł)",
      "standardAmount": "8000",
      "standardDays": 30,
      "standardCost": 960.91,
      "standardRrso": "297,52% (przykład kolejnej pożyczki, 8000 zł/30 dni)",
      "delayOutcome": "Warunki promo anulowane po naruszeniu terminu; wracają koszty umowne",
      "sourceUrl": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/"
    }
  },
  {
    "id": "oros",
    "brand": "Oros",
    "product": "Pierwsza pożyczka promocyjna",
    "offerUrl": "https://www.oros.pl/pozyczka",
    "legalLender": "Talaros Sp. z o.o. (kredytodawca wskazany w umowie)",
    "operator": "Fincapital Sp. z o.o.",
    "model": "Pożyczkodawca z pośrednictwem Fincapital",
    "isDirectModel": false,
    "status": "Aktywna w aktualnym kalkulatorze i FAQ",
    "minPromoAmount": 7000,
    "maxPromoAmount": 7000,
    "promoTermLabel": "30",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 7000,
    "exampleTermDays": 30,
    "examplePayable": 7000,
    "verificationFee": 0.01,
    "optionalServices": "Opłata rejestracyjna 0,01 zł z własnego rachunku; nie jest częścią kosztu pożyczki",
    "repeatLoanMax": 20000,
    "repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
    "conditionZero": "Brak wcześniejszej pożyczki w Oros; pożyczka co najmniej 7000 zł (pierwszy limit w kalkulatorze 7000 zł); terminowa spłata; pozytywna ocena zdolności",
    "delayConsequence": "Utrata promocyjnego rabatu; przykładowo 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł, plus odsetki za opóźnienie, jeśli mają zastosowanie",
    "tableNote": "Darmowość nie obejmuje małych kwot: oficjalne FAQ wymaga co najmniej 7000 zł, a pierwsza pożyczka jest limitowana do 7000 zł.",
    "primarySourceUrl": "https://www.oros.pl/pozyczka",
    "regulationUrl": "https://www.oros.pl/pytania-i-odpowiedzi",
    "requirements": {
      "ageMin": 18,
      "ageMax": 78,
      "citizenship": "Obywatel Polski zamieszkały w Polsce",
      "idDocument": "Ważny dowód osobisty",
      "bankAccount": "Własny osobisty rachunek bankowy",
      "verificationMethod": "Przelew rejestracyjny 0,01 zł z własnego konta",
      "incomeDocs": "Oświadczenie o dochodach we wniosku",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pełna zdolność do czynności prawnych i pozytywna ocena wniosku",
      "registries": "Ocena zdolności kredytowej i bazy informacji gospodarczej",
      "peselBlock": "PESEL nie może być zastrzeżony",
      "activeLoanLimit": "1 aktywna pożyczka jednocześnie",
      "channel": "Online",
      "hours": "Wniosek online; godziny infolinii Pn-Pt 8-20, Sb-Nd 9-17 (wg FAQ)",
      "payoutTime": "Po decyzji; godzina zależy od sesji bankowych",
      "repaymentMethod": "Przelew na rachunek / konto do spłaty",
      "earlyRepayment": "Tak, można spłacić przed terminem",
      "notes": "Darmowość wymaga kwoty co najmniej 7000 zł; to w praktyce cały limit pierwszej darmowej pożyczki",
      "sourceUrl": "https://www.oros.pl/pytania-i-odpowiedzi"
    },
    "costs": {
      "promoAmount": 7000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 7000,
      "promoRrso": "0%",
      "promoBasis": "Formularz: 7000 zł/30 dni, koszt kredytu 0 zł",
      "afterPromoLossCost": "840.90",
      "verificationFeeNote": "0,01 zł opłata rejestracyjna",
      "standardAmount": "7000",
      "standardDays": 30,
      "standardCost": 840.9,
      "standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
      "delayOutcome": "Utrata rabatu; standardowe opłaty i maksymalne odsetki za opóźnienie",
      "sourceUrl": "https://www.oros.pl/pozyczka"
    }
  },
  {
    "id": "wonga",
    "brand": "Wonga",
    "product": "Pierwsza pożyczka krótkoterminowa",
    "offerUrl": "https://www.wonga.pl/okazje/",
    "legalLender": "Wonga.pl Sp. z o.o.",
    "operator": "Brak - serwis pożyczkodawcy",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna; aktualna strona wskazuje pierwszą pożyczkę 61-dniową za 0 zł",
    "minPromoAmount": 100,
    "maxPromoAmount": 6000,
    "promoTermLabel": "61",
    "promoTermDays": 61,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 6000,
    "exampleTermDays": 61,
    "examplePayable": 6000,
    "verificationFee": 0.1,
    "optionalServices": "Przelew weryfikacyjny 0,10 zł lub logowanie do bankowości online",
    "repeatLoanMax": 9600,
    "repeatRrso": "Ustalana indywidualnie; kolejna chwilówka ma standardowe koszty",
    "conditionZero": "Nowy klient, pierwsza pożyczka krótkoterminowa do 6000 zł na 61 dni; pozytywna weryfikacja danych i zdolności kredytowej",
    "delayConsequence": "Promocja uzależniona od spłaty zgodnej z umową; w razie opóźnienia mogą powstać opłaty i odsetki zgodnie z umową",
    "tableNote": "Potwierdzone aktualnie: 100-6000 zł / 61 dni; weryfikacja tożsamości przez bankowość lub przelew 10 gr.",
    "primarySourceUrl": "https://www.wonga.pl/okazje/",
    "regulationUrl": "https://www.wonga.pl/pomoc",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Obywatel polski",
      "idDocument": "Ważny dowód osobisty",
      "bankAccount": "Indywidualny rachunek bankowy, którego wnioskodawca jest jedynym właścicielem",
      "verificationMethod": "Logowanie do bankowości online albo przelew 0,10 zł",
      "incomeDocs": "Brak ogólnego wymogu zaświadczenia w FAQ; decyzja po ocenie zdolności",
      "requiresIncomeDoc": false,
      "creditworthiness": "Weryfikacja danych osobowych i zdolności kredytowej",
      "registries": "BIK/rejestry - szczegółowa lista niepodana w otwartej sekcji pomocy",
      "peselBlock": "Przed wnioskiem trzeba cofnąć zastrzeżenie PESEL",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Rejestracja online; obsługa serwisu wg infolinii",
      "payoutTime": "Szybka wypłata po akceptacji; zależy od banku",
      "repaymentMethod": "Przelew na indywidualny rachunek wskazany w umowie",
      "earlyRepayment": "Tak, na zasadach umowy i ustawy",
      "notes": "Opłata weryfikacyjna 10 gr; źródło nie rozstrzyga, czy jest zwracana",
      "sourceUrl": "https://www.wonga.pl/pomoc"
    },
    "costs": {
      "promoAmount": 6000,
      "promoDays": 61,
      "promoCost": 0,
      "promoTotal": 6000,
      "promoRrso": "0%",
      "promoBasis": "Strona: koszt pierwszej pożyczki 61-dniowej zawsze 0 zł",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0,10 zł przelew weryfikacyjny (alternatywnie logowanie bankowe)",
      "standardAmount": null,
      "standardDays": null,
      "standardCost": null,
      "standardRrso": "Koszt kolejnych pożyczek indywidualny",
      "delayOutcome": "Koszty i odsetki zgodne z umową po opóźnieniu",
      "sourceUrl": "https://www.wonga.pl/okazje/"
    }
  },
  {
    "id": "pozyczka-plus",
    "brand": "Pożyczka Plus",
    "product": "Pierwsza pożyczka za darmo",
    "offerUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
    "legalLender": "Arena Finance Sp. z o.o. (KRS 0000617270; RIP000407)",
    "operator": "Aventus Group Sp. z o.o.",
    "model": "Pożyczkodawca + pośrednik obsługujący profil/wniosek",
    "isDirectModel": false,
    "status": "Aktywna na stronie i w regulaminie promocji",
    "minPromoAmount": 2100,
    "maxPromoAmount": 8000,
    "promoTermLabel": "30",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 8000,
    "exampleTermDays": 30,
    "examplePayable": 8000,
    "verificationFee": 0,
    "optionalServices": "Brak opłaty dodatkowej potwierdzonej na stronie; wymagane konto osobiste i weryfikacja",
    "repeatLoanMax": 20000,
    "repeatRrso": "297,52%; przykład 8000 zł/30 dni: do spłaty 8960,91 zł",
    "conditionZero": "Pierwsza pożyczka nowego klienta, kwota objęta promocją 2100-8000 zł, 30 dni, pozytywna ocena zdolności kredytowej i terminowa spłata",
    "delayConsequence": "Promocja może zostać anulowana; pożyczka wraca do standardowych kosztów, możliwe odsetki za opóźnienie",
    "tableNote": "Widełki 2100-8000 zł/30 dni potwierdzone aktualną stroną i regulaminem.",
    "primarySourceUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
    "regulationUrl": "https://admin.pozyczkaplus.pl/images/Dokumenty/Regulamin_Promocji_za_0_PLUS.pdf",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Wymagania obywatelstwa/rezydencji należy potwierdzić w umowie; wymagane konto PL",
      "idDocument": "Dowód osobisty",
      "bankAccount": "Osobiste konto bankowe",
      "verificationMethod": "Weryfikacja danych; szczegółowa metoda zależna od procesu",
      "incomeDocs": "Dokumenty dochodowe mogą być wymagane przy określonej kwocie",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej",
      "registries": "BIK i bazy informacji gospodarczej",
      "peselBlock": "PESEL - status weryfikowany; szczegóły procesu potwierdzić",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Wniosek online; szybka decyzja i wypłata deklarowane przez stronę",
      "payoutTime": "Jednorazowo po 30 dniach",
      "repaymentMethod": "Przelew na rachunek wskazany w umowie",
      "earlyRepayment": "Prawo wcześniejszej spłaty zgodnie z ustawą/umową",
      "notes": "Minimalna kwota darmowa to 2100 zł; 500-2000 zł jest płatne",
      "sourceUrl": "https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie"
    },
    "costs": {
      "promoAmount": 8000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 8000,
      "promoRrso": "0%",
      "promoBasis": "Przykład 8000 zł/30 dni: spłata 8000 zł",
      "afterPromoLossCost": "8960.91",
      "verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
      "standardAmount": "8000",
      "standardDays": 30,
      "standardCost": 960.91,
      "standardRrso": "297,52%; 8000 zł/30 dni, do spłaty 8960,91 zł",
      "delayOutcome": "Promocja może zostać anulowana; standardowa tabela kosztów i odsetki",
      "sourceUrl": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/"
    }
  },
  {
    "id": "vivigo",
    "brand": "Vivigo",
    "product": "Pierwsza pożyczka za darmo",
    "offerUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
    "legalLender": "Soonly Finance Sp. z o.o. (KRS 0000418977)",
    "operator": "Brak - serwis pożyczkodawcy",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna na stronie; przykład reprezentatywny z 01.10.2026",
    "minPromoAmount": 100,
    "maxPromoAmount": 5000,
    "promoTermLabel": "61",
    "promoTermDays": 61,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 5000,
    "exampleTermDays": 61,
    "examplePayable": 5000,
    "verificationFee": 0.01,
    "optionalServices": "Opłata rejestracyjna: 0,01 zł zwykłym przelewem lub 1 zł przez Autopay; wg strony opłata jest zwracana",
    "repeatLoanMax": 9600,
    "repeatRrso": "297,32%; przykład 6100 zł/30 dni: koszt 732,41 zł, do spłaty 6832,41 zł (stan 01.10.2026)",
    "conditionZero": "Pierwsza pożyczka dla nowego klienta; kwota do 5000 zł; okres 61 dni; terminowa spłata; pozytywna ocena zdolności kredytowej",
    "delayConsequence": "Utrata warunków promocyjnych; koszty i odsetki naliczane zgodnie z umową",
    "tableNote": "Wnioski online można składać całodobowo; biuro obsługi klienta pracuje w wyznaczonych godzinach.",
    "primarySourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
    "regulationUrl": "https://www.vivigo.pl/pozyczka/gotowkowa",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Wymogi rezydencji należy potwierdzić w umowie",
      "idDocument": "Dowód osobisty",
      "bankAccount": "Własny rachunek bankowy",
      "verificationMethod": "Jednorazowy przelew weryfikacyjny 0,01 zł lub 1 zł przez Autopay; wg strony opłata zwracana",
      "incomeDocs": "Bez zaświadczeń; dane o dochodzie i źródle dochodu w formularzu",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej",
      "registries": "BIK oraz ocena zdolności kredytowej",
      "peselBlock": "Przy zastrzeżonym PESEL weryfikacja może być niemożliwa - potwierdzić w formularzu",
      "activeLoanLimit": null,
      "channel": "Online, aplikacja, telefon",
      "hours": "Wnioski online 24/7; Obsługa: dni robocze 8-22, soboty 9-17, niedziele handlowe 10-18",
      "payoutTime": "Przykłady wskazują szybki przelew; czas indywidualny",
      "repaymentMethod": "Przelew bankowy / panel klienta",
      "earlyRepayment": "Szczegóły w umowie",
      "notes": "Pierwsza pożyczka maksymalnie 5000 zł; kolejne do 9600 zł",
      "sourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo"
    },
    "costs": {
      "promoAmount": 5000,
      "promoDays": 61,
      "promoCost": 0,
      "promoTotal": 5000,
      "promoRrso": "0%",
      "promoBasis": "Przykład kalkulatora 5000 zł/61 dni: oddajesz 5000 zł",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0,01 zł zwykły przelew lub 1 zł Autopay - strona podaje zwrot opłaty",
      "standardAmount": "6100",
      "standardDays": 30,
      "standardCost": 732.41,
      "standardRrso": "297,32%; 6100 zł/30 dni, do spłaty 6832,41 zł",
      "delayOutcome": "Koszty i odsetki zgodne z umową; 0% dotyczy pierwszej pożyczki i terminowej spłaty",
      "sourceUrl": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo"
    }
  },
  {
    "id": "kuki",
    "brand": "Kuki",
    "product": "Pierwsza promocyjna pożyczka",
    "offerUrl": "https://www.kuki.pl/",
    "legalLender": "Ducatos Sp. z o.o. (KRS 0000655385)",
    "operator": "Fincapital Sp. z o.o. (KRS 0000653383)",
    "model": "Pośrednik + prawny pożyczkodawca Ducatos",
    "isDirectModel": false,
    "status": "Aktywna w kalkulatorze i FAQ",
    "minPromoAmount": 7000,
    "maxPromoAmount": 7000,
    "promoTermLabel": "30",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 7000,
    "exampleTermDays": 30,
    "examplePayable": 7000,
    "verificationFee": 0.01,
    "optionalServices": "Opłata rejestracyjna 0,01 zł z własnego rachunku bankowego",
    "repeatLoanMax": 20000,
    "repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
    "conditionZero": "Brak wcześniejszej pożyczki w Kuki; kwota co najmniej 7000 zł; pierwsza pożyczka max. 7000 zł; terminowa spłata; pozytywna ocena zdolności",
    "delayConsequence": "Promocja zostaje anulowana; przy 7000 zł/30 dni przykład standardowy: 840,90 zł kosztu kredytu, 7840,90 zł do spłaty, poza ewentualnymi kosztami opóźnienia",
    "tableNote": "Darmowa promocja działa tylko przy 7000 zł (próg min. 7000 zł i maks. pierwsza kwota 7000 zł). Fincapital jest pośrednikiem, nie pożyczkodawcą.",
    "primarySourceUrl": "https://www.kuki.pl/",
    "regulationUrl": "https://www.kuki.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
    "requirements": {
      "ageMin": 18,
      "ageMax": 78,
      "citizenship": "Obywatel Polski zamieszkały w Polsce",
      "idDocument": "Ważny dowód osobisty",
      "bankAccount": "Własny osobisty rachunek bankowy",
      "verificationMethod": "Przelew rejestracyjny 0,01 zł z osobistego rachunku",
      "incomeDocs": "Oświadczenie o dochodach i zdolności kredytowej",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności; brak opóźnień w innych instytucjach",
      "registries": "Ocena zdolności kredytowej i weryfikacja rejestrów",
      "peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
      "activeLoanLimit": "Tak - tylko jedna aktywna pożyczka w Kuki",
      "channel": "Online",
      "hours": "Rejestracja 24h; wypłata wg strony nawet 24/7, decyzja zależna od weryfikacji",
      "payoutTime": "Jednorazowo po 30 dniach",
      "repaymentMethod": "Przelew na konto spłaty wskazane w panelu",
      "earlyRepayment": "Możliwa; zasady w umowie",
      "notes": "Darmowa promocja tylko przy 7000 zł; marka obsługiwana przez pośrednika Fincapital",
      "sourceUrl": "https://www.kuki.pl/pytania-i-odpowiedzi"
    },
    "costs": {
      "promoAmount": 7000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 7000,
      "promoRrso": "0%",
      "promoBasis": "Przykład 7000 zł/30 dni: koszt 0 zł, do spłaty 7000 zł",
      "afterPromoLossCost": "840.90",
      "verificationFeeNote": "0,01 zł opłata rejestracyjna z konta osobistego",
      "standardAmount": "7000",
      "standardDays": 30,
      "standardCost": 840.9,
      "standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
      "delayOutcome": "Promocja anulowana przy spóźnieniu; standardowy koszt 840,90 zł + możliwe koszty opóźnienia",
      "sourceUrl": "https://www.kuki.pl/"
    }
  },
  {
    "id": "finbo",
    "brand": "Finbo",
    "product": "Pierwsza promocyjna pożyczka",
    "offerUrl": "https://www.finbo.pl/",
    "legalLender": "PrimaStar Sp. z o.o. (KRS 0000655110)",
    "operator": "Fincapital Sp. z o.o. (KRS 0000653383)",
    "model": "Pośrednik + prawny pożyczkodawca PrimaStar",
    "isDirectModel": false,
    "status": "Aktywna w kalkulatorze i FAQ",
    "minPromoAmount": 7000,
    "maxPromoAmount": 7000,
    "promoTermLabel": "30",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 7000,
    "exampleTermDays": 30,
    "examplePayable": 7000,
    "verificationFee": 0.01,
    "optionalServices": "Opłata rejestracyjna 0,01 zł z osobistego rachunku bankowego",
    "repeatLoanMax": 20000,
    "repeatRrso": "297,58%; przykład 7000 zł/30 dni: koszt 840,90 zł, do spłaty 7840,90 zł",
    "conditionZero": "Brak wcześniejszej pożyczki w Finbo; kwota co najmniej 7000 zł; pierwsza pożyczka max. 7000 zł; terminowa spłata; pozytywna ocena zdolności",
    "delayConsequence": "Promocja zostaje anulowana; przy 7000 zł/30 dni przykład standardowy: koszt 840,90 zł, do spłaty 7840,90 zł, plus ewentualne koszty opóźnienia",
    "tableNote": "Darmowa promocja w praktyce tylko przy 7000 zł; Fincapital jest pośrednikiem, a pożyczkodawcą w dokumentach jest PrimaStar.",
    "primarySourceUrl": "https://www.finbo.pl/",
    "regulationUrl": "https://www.finbo.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
    "requirements": {
      "ageMin": 18,
      "ageMax": 78,
      "citizenship": "Obywatel Polski zamieszkały w Polsce",
      "idDocument": "Ważny dowód osobisty",
      "bankAccount": "Własny osobisty rachunek bankowy",
      "verificationMethod": "Przelew rejestracyjny 0,01 zł z osobistego rachunku",
      "incomeDocs": "Oświadczenie o dochodach i zdolności kredytowej",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności; brak opóźnień w innych instytucjach",
      "registries": "Ocena zdolności kredytowej i weryfikacja rejestrów",
      "peselBlock": "PESEL musi umożliwiać ocenę; szczegóły potwierdzić w formularzu",
      "activeLoanLimit": "Tak - tylko jedna aktywna pożyczka w Finbo",
      "channel": "Online",
      "hours": "Wniosek i profil online; obsługa Pn-Pt 8-20, Sb-Nd 9-17",
      "payoutTime": "Wypłata nawet w 15 minut od decyzji - deklaracja serwisu",
      "repaymentMethod": "Przelew na konto wskazane w panelu",
      "earlyRepayment": "Możliwa; zasady w umowie",
      "notes": "Darmowa promocja wyłącznie przy 7000 zł; marka obsługiwana przez Fincapital",
      "sourceUrl": "https://www.finbo.pl/pytania-i-odpowiedzi"
    },
    "costs": {
      "promoAmount": 7000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 7000,
      "promoRrso": "0%",
      "promoBasis": "Przykład 7000 zł/30 dni: koszt 0 zł, do spłaty 7000 zł",
      "afterPromoLossCost": "840.90",
      "verificationFeeNote": "0,01 zł opłata rejestracyjna z konta osobistego",
      "standardAmount": "7000",
      "standardDays": 30,
      "standardCost": 840.9,
      "standardRrso": "297,58%; 7000 zł/30 dni, do spłaty 7840,90 zł",
      "delayOutcome": "Promocja anulowana przy spóźnieniu; standardowy koszt 840,90 zł + możliwe koszty opóźnienia",
      "sourceUrl": "https://www.finbo.pl/"
    }
  },
  {
    "id": "provident-nachwile",
    "brand": "Provident naChwile",
    "product": "Pożyczka krótkoterminowa naChwile",
    "offerUrl": "https://www.provident.pl/pozyczka-krotkoterminowa",
    "legalLender": "Provident Polska S.A.",
    "operator": "Brak - serwis pożyczkodawcy",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna na aktualnej stronie produktu",
    "minPromoAmount": 500,
    "maxPromoAmount": 6000,
    "promoTermLabel": "61",
    "promoTermDays": 61,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 6000,
    "exampleTermDays": 61,
    "examplePayable": 6000,
    "verificationFee": 0,
    "optionalServices": "Nie stwierdzono obowiązkowego pakietu; strona wymienia dowód osobisty, rachunek bankowy oraz dokument potwierdzający dochód",
    "repeatLoanMax": null,
    "repeatRrso": null,
    "conditionZero": "Oferta dla nowych klientów; kwota 500-6000 zł; jedna rata po 61 dniach; pozytywna ocena zdolności kredytowej; pełnoletniość i polskie obywatelstwo",
    "delayConsequence": "Dodatkowe koszty za opóźnienie zgodnie z umową; bezwarunkowa darmowość dotyczy terminowej spłaty",
    "tableNote": "Aktualna strona potwierdza min. 500 zł, max. 6000 zł i 61 dni; wymagany jest dokument potwierdzający dochód.",
    "primarySourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa",
    "regulationUrl": "https://www.provident.pl/pierwsza-pozyczka-za-darmo",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Wyłącznie obywatel Polski",
      "idDocument": "Dowód osobisty",
      "bankAccount": "Konto bankowe",
      "verificationMethod": "Weryfikacja danych i rachunku; sposób szczegółowy zależny od procesu",
      "incomeDocs": "Dokument potwierdzający dochody jest wymagany wg strony produktu",
      "requiresIncomeDoc": true,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej",
      "registries": "Weryfikacja tożsamości i zdolności; szczegółowa lista rejestrów nie została potwierdzona na stronie produktu",
      "peselBlock": "PESEL i pozostałe dane identyfikacyjne muszą przejść weryfikację",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Wniosek online 24/7",
      "payoutTime": "Strona informuje o przelewie nawet w 15 minut od akceptacji umowy",
      "repaymentMethod": "Przelew na indywidualny numer rachunku z umowy",
      "earlyRepayment": "Możliwa zgodnie z umową i ustawą",
      "notes": "W odróżnieniu od części konkurentów wymaga dokumentu potwierdzającego dochód",
      "sourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa"
    },
    "costs": {
      "promoAmount": 6000,
      "promoDays": 61,
      "promoCost": 0,
      "promoTotal": 6000,
      "promoRrso": "0%",
      "promoBasis": "Strona potwierdza kwota do spłaty równa kwocie pożyczki",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0 zł - logowanie do banku (usługa AIS; alternatywnie przelew 1 zł)",
      "standardAmount": null,
      "standardDays": null,
      "standardCost": null,
      "standardRrso": null,
      "delayOutcome": "Dodatkowe koszty za opóźnienie zgodnie z umową",
      "sourceUrl": "https://www.provident.pl/pozyczka-krotkoterminowa"
    }
  },
  {
    "id": "miloan",
    "brand": "MiLoan",
    "product": "Pierwsza darmowa chwilówka",
    "offerUrl": "https://miloan.pl/static/darmowe-chwilowki",
    "legalLender": "MILOAN POLSKA Sp. z o.o. (KRS 0000613477)",
    "operator": "Brak - bezpośredni kredytodawca",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna na stronie poradnikowej i w dokumentach firmy",
    "minPromoAmount": null,
    "maxPromoAmount": 3000,
    "promoTermLabel": "30",
    "promoTermDays": 30,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 3000,
    "exampleTermDays": 30,
    "examplePayable": 3000,
    "verificationFee": 0,
    "optionalServices": "Weryfikacja przez otwartą bankowość (Kontomatik / TransactionLink) lub przelew symboliczny",
    "repeatLoanMax": 5000,
    "repeatRrso": null,
    "conditionZero": "Pierwsza pożyczka dla nowego klienta; max. 3000 zł; spłata w 30 dni; min. 21 lat; dowód, własny rachunek, telefon, e-mail; pozytywna zdolność",
    "delayConsequence": "Promocja może zostać anulowana nawet przy jednodniowym opóźnieniu; koszty i odsetki zgodnie z umową",
    "tableNote": "Pierwsza pożyczka do 3 000 zł na 30 dni (wiek 21-75 lat). MiLoan Card to odrębny produkt kartowy.",
    "primarySourceUrl": "https://miloan.pl/static/darmowe-chwilowki",
    "regulationUrl": "https://miloan.pl/info",
    "requirements": {
      "ageMin": 21,
      "ageMax": null,
      "citizenship": "Osoba fizyczna spełniająca wymogi kredytodawcy; rezydencja do potwierdzenia",
      "idDocument": "Dowód osobisty",
      "bankAccount": "Osobiste konto bankowe",
      "verificationMethod": "Otwarta bankowość (Kontomatik / TransactionLink) lub przelew weryfikacyjny z własnego konta",
      "incomeDocs": "Bez dokumentów dochodowych i wyciągów; dochód/źródło dochodu podawane we wniosku",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej; min. wiek 21 lat",
      "registries": "BIK, ERIF, BIG InfoMonitor, KRD oraz platformy wymiany informacji pożyczkowej",
      "peselBlock": "PESEL nie może być zastrzeżony",
      "activeLoanLimit": "1 aktywna pożyczka jednocześnie",
      "channel": "Online",
      "hours": "Obsługa Pn-Pt 8:00-19:00; wniosek przez internet",
      "payoutTime": "Decyzja nawet w kilkanaście minut; przelew do 7 dni roboczych wg formularza informacyjnego",
      "repaymentMethod": "Przelew na rachunek MILOAN POLSKA / panel klienta",
      "earlyRepayment": "Możliwa; umowa ramowa i ustawa",
      "notes": "Maksymalna darmowa kwota 3000 zł; minimalny próg promocji nie został potwierdzony na stronie promocji",
      "sourceUrl": "https://miloan.pl/static/darmowe-chwilowki"
    },
    "costs": {
      "promoAmount": 3000,
      "promoDays": 30,
      "promoCost": 0,
      "promoTotal": 3000,
      "promoRrso": "0%",
      "promoBasis": "Strona deklaruje brak prowizji i odsetek przy terminowej spłacie",
      "afterPromoLossCost": null,
      "verificationFeeNote": "0 zł - logowanie do banku (alternatywnie przelew 0,01 zł / 1 zł)",
      "standardAmount": null,
      "standardDays": null,
      "standardCost": null,
      "standardRrso": null,
      "delayOutcome": "Po 1 dniu opóźnienia promocja może zostać anulowana; prowizja, odsetki i odsetki za opóźnienie",
      "sourceUrl": "https://miloan.pl/static/darmowe-chwilowki"
    }
  },
  {
    "id": "rodzinne-pozyczki",
    "brand": "Rodzinne Pożyczki",
    "product": "Pierwsza Pożyczka - promocja I Edycja",
    "offerUrl": "https://rodzinnepozyczki.pl/",
    "legalLender": "Rodzinne Pożyczki Sp. z o.o. (KRS 0000777494; RIP 000462)",
    "operator": "Brak - bezpośredni pożyczkodawca",
    "model": "Pożyczkodawca bezpośredni",
    "isDirectModel": true,
    "status": "Aktywna; regulamin wskazuje ważność do 31.12.2026",
    "minPromoAmount": null,
    "maxPromoAmount": 3000,
    "promoTermLabel": "61",
    "promoTermDays": 61,
    "installments": 1,
    "promoRrso": "0%",
    "promoCost": 0,
    "exampleAmount": 3000,
    "exampleTermDays": 61,
    "examplePayable": 3000,
    "verificationFee": 0,
    "optionalServices": "Brak obowiązkowej usługi dodatkowej potwierdzonej na stronie",
    "repeatLoanMax": null,
    "repeatRrso": "215% dla programu stałego klienta bez opóźnień; 297% w ofercie standardowej (przykłady na stronie)",
    "conditionZero": "Pierwsza umowa z pożyczkodawcą; oferta do 3000 zł na 61 dni; pozytywna ocena zdolności kredytowej; terminowa spłata",
    "delayConsequence": "Promocja nie obowiązuje; formularz informacyjny dla 3000 zł wskazuje przykład 422,84 zł całkowitego kosztu po przekroczeniu terminu (RRSO 120%)",
    "tableNote": "Promocja I Edycji obowiązuje do 31.12.2026.",
    "primarySourceUrl": "https://rodzinnepozyczki.pl/",
    "regulationUrl": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61",
    "requirements": {
      "ageMin": 18,
      "ageMax": null,
      "citizenship": "Polski rezydent/obywatel - szczegóły do potwierdzenia w pełnym formularzu",
      "idDocument": "Dowód osobisty, dane identyfikacyjne",
      "bankAccount": "Własny rachunek bankowy",
      "verificationMethod": "Logowanie do banku (Kontomatik, 0 zł)",
      "incomeDocs": "Strona podkreśla minimum formalności, bezzaświadczeniowy charakter; może wymagać potwierdzenia dochodu",
      "requiresIncomeDoc": false,
      "creditworthiness": "Pozytywna ocena zdolności kredytowej; brak upadłości i zdolność spłaty",
      "registries": "BIK oraz ocena zdolności kredytowej",
      "peselBlock": "Wymagane dane identyfikacyjne; PESEL musi umożliwiać ocenę wniosku",
      "activeLoanLimit": null,
      "channel": "Online",
      "hours": "Kontakt: dni robocze 8-22, weekendy 8-20; decyzja deklarowana w 15 minut",
      "payoutTime": "Wypłata na konto; formularz przykładowy nie daje SLA przelewu",
      "repaymentMethod": "Przelew na rachunek wskazany w umowie",
      "earlyRepayment": "Warunki w umowie; ustawowe prawo wcześniejszej spłaty",
      "notes": "Regulamin edycji promocji podaje termin do 31.12.2026 - należy odświeżyć po tej dacie",
      "sourceUrl": "https://rodzinnepozyczki.pl/"
    },
    "costs": {
      "promoAmount": 3000,
      "promoDays": 61,
      "promoCost": 0,
      "promoTotal": 3000,
      "promoRrso": "0%",
      "promoBasis": "Przykład 3000 zł/61 dni: spłata 3000 zł",
      "afterPromoLossCost": "422.84",
      "verificationFeeNote": "0 zł - logowanie do banku (Kontomatik)",
      "standardAmount": "3000",
      "standardDays": 61,
      "standardCost": 422.84,
      "standardRrso": "Przykład formularza po przekroczeniu terminu: koszt 422,84 zł, łączna spłata 3422,84 zł, RRSO 120%",
      "delayOutcome": "Po utracie promo koszt przy 3000 zł w przykładzie wynosi 422,84 zł; dodatkowo odsetki za opóźnienie",
      "sourceUrl": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61"
    }
  }
];

export const INTERMEDIARIES: IntermediaryEntry[] = [
  {
    "id": "modna-pozyczka",
    "name": "Modna Pożyczka",
    "type": "Pośrednik",
    "tableDeclaration": "Oferty partnerów - pierwsza pożyczka do 500 zł",
    "guaranteesOwnZero": "Nie",
    "description": "Warunki, pożyczkodawca, kwota do wypłaty i RRSO zależne od partnera; weryfikacja zwykle przelewem 0,01 zł lub przez Kontomatik.",
    "notes": "Dokładne wymogi wiekowe i dochodowe określa partner finansowy w ofercie.",
    "usageNote": "Serwis pośrednictwa - umowa i parametry ustalane są z wybranym partnerem.",
    "url": "https://modnapozyczka.pl/"
  },
  {
    "id": "onlinepozyczka-pl",
    "name": "OnlinePożyczka.pl",
    "type": "Pośrednik",
    "tableDeclaration": "Oferty partnerów - pierwsza pożyczka do 1 000 zł",
    "guaranteesOwnZero": "Nie",
    "description": "Jedna aplikacja przekazywana do wielu partnerów; finalny kredytodawca i warunki zależą od oferty partnera",
    "notes": "Szczegółowe parametry określa umowa z partnerem.",
    "usageNote": "Weryfikować konkretną umowę i pożyczkodawcę przed porównaniem",
    "url": "https://onlinepozyczka.pl/"
  },
  {
    "id": "solcredit",
    "name": "SolCredit",
    "type": "Pośrednik",
    "tableDeclaration": "Wybrane oferty 0% u partnerów pośrednika",
    "guaranteesOwnZero": "Nie",
    "description": "Zakres 1 000-30 000 zł oraz okres 91-120 dni; koszt zależy od wybranego pożyczkodawcy.",
    "notes": "Brak jednej oferty 0%",
    "usageNote": "Tylko lista partnerów / porównywarka, bez własnego RRSO",
    "url": "https://solcredit.pl/"
  },
  {
    "id": "finpug",
    "name": "Finpug",
    "type": "Pośrednik / porównywarka",
    "tableDeclaration": "Oferty 0% dostępne u wybranych partnerów",
    "guaranteesOwnZero": "Nie",
    "description": "Oferta dopasowywana automatycznie; koszty i pożyczkodawca zależą od partnera",
    "notes": "Brak jednej oferty 0%",
    "usageNote": "Serwis pośrednictwa - parametry i koszty zależą od finalnego pożyczkodawcy.",
    "url": "https://finpug.pl/"
  },
  {
    "id": "crezu",
    "name": "Crezu",
    "type": "Pośrednik",
    "tableDeclaration": "Pierwsza pożyczka 0% u wybranych partnerów",
    "guaranteesOwnZero": "Nie",
    "description": "Kwoty 100-10 000 zł na 15-60 dni; rzeczywisty zakres zależy od partnera.",
    "notes": "Brak jednej oferty 0%",
    "usageNote": "Porównywać dopiero po uzyskaniu oferty partnera",
    "url": "https://crezu.pl/"
  },
  {
    "id": "cashtero",
    "name": "Cashtero",
    "type": "Pośrednik",
    "tableDeclaration": "Oferty 0% dostępne u wybranych partnerów",
    "guaranteesOwnZero": "Nie",
    "description": "Zakres 100-10 000 zł na 61-90 dni; koszty zależne od partnera.",
    "notes": "Brak jednej oferty 0%",
    "usageNote": "Serwis pośredniczy, nie udziela jednej własnej chwilówki",
    "url": "https://cashtero.pl/"
  },
  {
    "id": "zaimoo",
    "name": "Zaimoo",
    "type": "Pośrednik / agregator",
    "tableDeclaration": "Promocje 0% dla nowych klientów u wybranych partnerów",
    "guaranteesOwnZero": "Nie",
    "description": "Do 5 000 zł na 30 dni; konkretna oferta zależy od partnera.",
    "notes": "Brak jednej oferty 0%",
    "usageNote": "Wymaga weryfikacji nazwy kredytodawcy i finalnego formularza",
    "url": "https://zaimoo.pl/"
  },
  {
    "id": "payto",
    "name": "Payto",
    "type": "Pośrednik",
    "tableDeclaration": "Wybrane promocje partnerów od RRSO 0%",
    "guaranteesOwnZero": "Nie",
    "description": "Do 80000 zł/120 mies. ogółem; produkt chwilówkowy i koszt zależą od partnera",
    "notes": "Brak gwarantowanego 0%",
    "usageNote": "Nie traktować hasła \"od 0%\" jako gwarancji darmowej chwilówki",
    "url": "https://payto.pl/"
  }
];

export const EXCLUDED_ENTRIES: ExcludedEntry[] = [
  {
    "id": "creditstar",
    "brandOrGroup": "Creditstar",
    "reason": "Nie jest chwilówką 0% całkowitego kosztu",
    "justification": "0% odsetek do terminu pierwszej raty, jednak występują prowizja i pozostałe koszty (RRSO 24,90% / 46,44%)."
  },
  {
    "id": "netcredit-halvo-cardina-axi-card",
    "brandOrGroup": "Netcredit / Halvo / Cardina / AXI-card",
    "reason": "Karty kredytowe / limity, nie klasyczna chwilówka przelewowa",
    "justification": "Bezpłatny okres lub brak kosztów przy nieużyciu limitu nie oznacza darmowej pożyczki gotówkowej; inna konstrukcja produktu."
  },
  {
    "id": "easypln",
    "brandOrGroup": "EasyPLN",
    "reason": "Promocja wycofana",
    "justification": "Aktualizacja oferty z 19.06.2026 usunęła promocję RRSO 0%; pożyczka jest płatna."
  },
  {
    "id": "ekspres-pozyczka",
    "brandOrGroup": "Ekspres Pożyczka",
    "reason": "Brak promocji 0%",
    "justification": "RRSO 297,32% dotyczy również pierwszej pożyczki."
  },
  {
    "id": "wandoo-avinto",
    "brandOrGroup": "Wandoo / Avinto",
    "reason": "Brak promocji 0%",
    "justification": "Pożyczka płatna już od pierwszej umowy (RRSO ok. 297%)."
  },
  {
    "id": "avafin-extra-portfel",
    "brandOrGroup": "AvaFin / Extra Portfel",
    "reason": "Oferta płatna od pierwszej umowy",
    "justification": "Produkty płatne z RRSO ok. 298-313%."
  },
  {
    "id": "wonga-na-raty",
    "brandOrGroup": "Wonga na Raty",
    "reason": "Produkt ratalny, nie chwilówka 0%",
    "justification": "Pożyczka ratalna z kosztami; osobno od pierwszej darmowej chwilówki Wonga."
  },
  {
    "id": "letocredit",
    "brandOrGroup": "Letocredit",
    "reason": "Nie jest bezkosztowe 0%",
    "justification": "Symboliczna stopa 0,01% zamiast RRSO 0% - poza definicją całkowicie bezkosztowej chwilówki."
  }
];

export const VERIFIED_SOURCES: SourceEntry[] = [
  {
    "brand": "InstaFin",
    "type": "Oferta i promocja",
    "url": "https://instafin.pl/",
    "confirms": "Kalkulator: RRSO 0% od 1100 zł; kwota do 5000 zł; opcjonalny pakiet Chroń PESEL",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "InstaFin",
    "type": "Regulamin promocji",
    "url": "https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf",
    "confirms": "1100-5000 zł, maks. 30 dni, nowy klient, rabat 100% prowizji i odsetek, anulowanie przy spóźnieniu",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Feniko",
    "type": "Oferta darmowej pożyczki",
    "url": "https://feniko.pl/pierwsza-pozyczka-za-darmo",
    "confirms": "Nowy klient, max 3000 zł, udokumentowany dochód, 61 dni",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Feniko",
    "type": "Regulamin promocji PDF",
    "url": "https://feniko.pl/build/documents/regulamin_promocji_masz_az_tyle.pdf",
    "confirms": "Kwota 300-3000 zł, 61 dni, pożyczka jednoratalna, pożyczkodawca i warunki uczestnictwa",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Smart Pożyczka",
    "type": "Strona pierwszej pożyczki 0%",
    "url": "https://smartpozyczka.pl/pozyczki-online/pierwsza-pozyczka-za-darmo/",
    "confirms": "Aktualizacja 14.12.2026; 2100-8000 zł; 65 dni; przykłady kosztów",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Smart Pożyczka",
    "type": "Regulamin promocji",
    "url": "https://admin.smartpozyczka.pl/images/Dokumenty/Pierwsza_Pozyczka_Za_Darmo_SMART_LTU.pdf",
    "confirms": "LTU Finance jako pożyczkodawca, Aventus jako pośrednik, warunki i ograniczenia promo",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Oros",
    "type": "Kalkulator i przykład reprezentatywny",
    "url": "https://www.oros.pl/pozyczka",
    "confirms": "7000 zł / 30 dni / RRSO 0%; osobna opłata rejestracyjna 0,01 zł; koszt standardowy 840,90 zł",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Oros",
    "type": "FAQ: warunki 0% i klient",
    "url": "https://www.oros.pl/pytania-i-odpowiedzi",
    "confirms": "Nowy klient, min. 7000 zł, terminowa spłata; wiek 18-78; wymagane dokumenty i konto; możliwość wcześniejszej spłaty",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Wonga",
    "type": "Okazje / darmowa pożyczka",
    "url": "https://www.wonga.pl/okazje/",
    "confirms": "Pierwsza pożyczka do 6000 zł na 61 dni za 0 zł",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Wonga",
    "type": "Pomoc / weryfikacja i wymogi",
    "url": "https://www.wonga.pl/pomoc",
    "confirms": "Wiek 18+, obywatelstwo PL, dowód, telefon, e-mail, własne konto; weryfikacja bankowością lub 10 gr",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Pożyczka Plus",
    "type": "Pierwsza pożyczka za darmo",
    "url": "https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/",
    "confirms": "2100-8000 zł/30 dni; 0% dla nowego klienta; przykłady kwot do spłaty",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Pożyczka Plus",
    "type": "Regulamin promocji",
    "url": "https://admin.pozyczkaplus.pl/images/Dokumenty/Regulamin_Promocji_za_0_PLUS.pdf",
    "confirms": "Arena Finance Sp. z o.o.; warunki rabatu 100%; pośrednik Aventus Group",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Pożyczka Plus",
    "type": "FAQ",
    "url": "https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie",
    "confirms": "Wymagania: 18+, dowód, konto osobiste, telefon, e-mail; kwoty 500-8000, darmowe 2100-8000",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Vivigo",
    "type": "Pierwsza darmowa pożyczka",
    "url": "https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo",
    "confirms": "5000 zł/61 dni, 0 zł kosztu, RRSO 0%",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Vivigo",
    "type": "Pożyczka gotówkowa / koszty",
    "url": "https://www.vivigo.pl/pozyczka/gotowkowa",
    "confirms": "Opłata rejestracyjna 0,01 zł lub 1 zł przez Autopay; przykład kolejnej pożyczki i RRSO",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Kuki",
    "type": "Kalkulator / przykład / dane firmy",
    "url": "https://www.kuki.pl/",
    "confirms": "Pierwsza darmowa pożyczka 7000 zł / 30 dni; koszt przy braku rabatu 840,90 zł; pożyczkodawca Ducatos",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Kuki",
    "type": "FAQ",
    "url": "https://www.kuki.pl/pytania-i-odpowiedzi",
    "confirms": "Warunek min. 7000 zł; wiek 18-78; opłata 0,01 zł; tylko jedna aktywna pożyczka",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Kuki",
    "type": "Regulamin promocji",
    "url": "https://www.kuki.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
    "confirms": "Fincapital jako pośrednik, Ducatos jako pożyczkodawca",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Finbo",
    "type": "Kalkulator / przykład / dane firmy",
    "url": "https://www.finbo.pl/",
    "confirms": "Pierwsza pożyczka 7000 zł / 30 dni; koszt 0 przy terminowej spłacie, 840,90 zł standardowo",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Finbo",
    "type": "FAQ",
    "url": "https://www.finbo.pl/pytania-i-odpowiedzi",
    "confirms": "Min. 7000 zł do promo, wiek 18-78, 0,01 zł przelewu, jedna aktywna pożyczka",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Finbo",
    "type": "Regulamin promocji",
    "url": "https://www.finbo.pl/docs/Regulamin_Promocji_Pierwsza_Promocyjna_Pożyczka.pdf",
    "confirms": "Fincapital jako pośrednik, PrimaStar jako pożyczkodawca",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Provident naChwile",
    "type": "Strona produktu",
    "url": "https://www.provident.pl/pozyczka-krotkoterminowa",
    "confirms": "Kwota 500-6000 zł, 61 dni, 1 rata, wymagany dokument dochodu, 18+, obywatele Polski",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Provident naChwile",
    "type": "Pierwsza pożyczka za darmo",
    "url": "https://www.provident.pl/pierwsza-pozyczka-za-darmo",
    "confirms": "Nowy klient, RRSO 0%, koszt całkowity zero przy terminowej spłacie",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "MiLoan",
    "type": "Darmowe chwilówki",
    "url": "https://miloan.pl/static/darmowe-chwilowki",
    "confirms": "Max 3000 zł / 30 dni; wiek 21+; bez dokumentów dochodowych; BIK, ERIF, BIG, KRD, Credit-Check",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "MiLoan",
    "type": "Formularz informacyjny",
    "url": "https://miloan.pl/info",
    "confirms": "MILOAN POLSKA Sp. z o.o. jako kredytodawca, dane KRS i zasady wypłaty",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Rodzinne Pożyczki",
    "type": "Strona główna",
    "url": "https://rodzinnepozyczki.pl/",
    "confirms": "Do 3000 zł na 61 dni, koszt 0 zł, RRSO 0% warunkowo",
    "checkedAt": "2026-12-25"
  },
  {
    "brand": "Rodzinne Pożyczki",
    "type": "Formularz informacyjny i regulamin",
    "url": "https://rodzinnepozyczki.pl/formularz-informacyjny-regulamin/7/3000/61",
    "confirms": "I Edycja obowiązuje do 31.12.2026; Rodzinne Pożyczki jako pożyczkodawca; przykład kosztu po niedotrzymaniu terminu",
    "checkedAt": "2026-12-25"
  }
];

export const METHODOLOGY_ITEMS: MethodologyEntry[] = [
  {
    "parameter": "Maksymalna kwota 0%",
    "whyItMatters": "Ile można faktycznie pożyczyć bez kosztu",
    "howToCompare": "Porównywać wyłącznie kwotę objętą warunkami promocji, nie standardowy limit kolejnych pożyczek."
  },
  {
    "parameter": "Minimalna kwota 0%",
    "whyItMatters": "Czy promocja jest użyteczna przy małych potrzebach",
    "howToCompare": "Im niższa, tym bardziej elastyczna oferta; Kuki/Finbo/Oros wymagają praktycznie 7000 zł."
  },
  {
    "parameter": "Maksymalny okres 0%",
    "whyItMatters": "Czas na zgromadzenie środków do spłaty",
    "howToCompare": "Porównywać liczbę dni z regulaminu, nie ogólny zakres innych produktów."
  },
  {
    "parameter": "Koszt całkowity przy terminowej spłacie",
    "whyItMatters": "Podstawa definicji \"darmowej\" pożyczki",
    "howToCompare": "Wartość powinna wynosić 0 zł; osobno pokaż opłatę weryfikacyjną, jeśli występuje."
  },
  {
    "parameter": "RRSO przy spłacie terminowej",
    "whyItMatters": "Szybka kontrola kosztu oferty",
    "howToCompare": "Wymagane 0%; samo 0% odsetek nie wystarcza, jeśli jest prowizja lub inny koszt kredytu."
  },
  {
    "parameter": "Opłata rejestracyjna / weryfikacyjna",
    "whyItMatters": "Rzeczywisty wydatek na wejściu",
    "howToCompare": "Oddzielić od kosztu kredytu; wskazać czy jest zwracana."
  },
  {
    "parameter": "Konsekwencja jednodniowego opóźnienia",
    "whyItMatters": "Ryzyko utraty promocji",
    "howToCompare": "Porównywać konkretny koszt po utracie rabatu, a nie tylko standardową ofertę kolejnej pożyczki."
  },
  {
    "parameter": "Przykład reprezentatywny",
    "whyItMatters": "Pozwala porównać koszt liczbowo",
    "howToCompare": "Trzymać jedną kwotę i okres dla każdego produktu, najlepiej w osobnym scenariuszu 1000/3000/5000 zł, gdy kalkulator umożliwia."
  },
  {
    "parameter": "Wymagany wiek",
    "whyItMatters": "Zakres potencjalnych klientów",
    "howToCompare": "Szerszy przedział wiekowy daje większą dostępność oferty - porównuj dolną i górną granicę."
  },
  {
    "parameter": "Weryfikacja BIK/BIG/KRD/ERIF",
    "whyItMatters": "Wpływa na kwalifikację wnioskodawcy i dopasowanie",
    "howToCompare": "Nie oceniać \"przyznawalności\" bez danych; zapisać tylko faktyczne bazy wymienione przez pożyczkodawcę."
  },
  {
    "parameter": "Dokumenty dochodowe",
    "whyItMatters": "Wygoda i dostępność procesu",
    "howToCompare": "Odróżniać deklarację dochodu od obowiązku przedstawienia zaświadczenia/wyciągu."
  },
  {
    "parameter": "Czas decyzji i wypłaty",
    "whyItMatters": "Istotne przy pilnej potrzebie gotówki",
    "howToCompare": "Oddzielić deklarowany czas decyzji od czasu przelewu; zależy od godzin pracy banków."
  },
  {
    "parameter": "Dostępność w weekend / 24/7",
    "whyItMatters": "Użyteczność wniosku i wypłaty poza dniami roboczymi",
    "howToCompare": "Rozróżnić automatyczny formularz 24/7 od rzeczywistej decyzji i wypłaty 24/7."
  },
  {
    "parameter": "Model: bezpośredni czy pośrednik",
    "whyItMatters": "Ważne dla transparentności, porównywania marek i ryzyka wielokrotnych zapytań",
    "howToCompare": "Oros/Kuki/Finbo działają z Fincapital; Smart/Pożyczka Plus - Aventus; nie traktować agregatora jak kredytodawcy."
  },
  {
    "parameter": "Termin ważności promocji",
    "whyItMatters": "Oferta może wygasnąć i stracić aktualność",
    "howToCompare": "Sprawdzaj datę obowiązywania regulaminu - Rodzinne Pożyczki (I Edycja) obowiązuje do 31.12.2026."
  },
  {
    "parameter": "Odrębne produkty",
    "whyItMatters": "Eliminuje mylące porównania",
    "howToCompare": "Karty kredytowe, limity odnawialne, raty oraz kredyty z 0% odsetek lecz płatną prowizją nie należą do rankingu darmowych chwilówek."
  }
];
