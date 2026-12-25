export interface BrandFaqItem {
  id: string;
  question: string;
  answer: string;
  subHeading?: string;
  subBody?: string;
}

export interface BrandFaqSource {
  label: string;
  url: string;
}

export interface BrandFaqChapter {
  offerId: string;
  brand: string;
  subtitle: string;
  quickFacts: string;
  importantNote: string;
  contact: {
    phone?: string;
    email?: string;
    hours?: string;
    collections?: string;
  };
  items: BrandFaqItem[];
  sources: BrandFaqSource[];
}

/**
 * Osobne FAQ dla 11 marek z dokumentu z dnia 25.12.2026 (11 × 10 = 110 pytań i odpowiedzi).
 * Każde pytanie ma stabilny identyfikator kotwicy #faq-<offerId>-<numer>,
 * renderowane jest jako nagłówek H3 (z opcjonalnymi podsekcjami H4).
 */
export const BRAND_FAQS: BrandFaqChapter[] = [
  {
    offerId: 'vivigo',
    brand: 'Vivigo',
    subtitle: 'Profil klienta, aplikacja, przelew, kontakt i pierwsza pożyczka 0%',
    quickFacts:
      'Pierwsza pożyczka: do 5 000 zł na 61 dni z RRSO 0% według bieżącej oferty online. Operator marki: Soonly Finance sp. z o.o. Dane do wpłaty należy dobierać na oficjalnej stronie według banku i tytułu płatności.',
    importantNote:
      'Vivigo ostrzega, że numery 660 600 700 i 22 206 21 21 służą do odbierania połączeń - firma nie kontaktuje się z klientami z tych numerów. Nie podawaj kodów SMS ani danych logowania osobom dzwoniącym.',
    contact: {
      phone: '660 600 700',
      email: 'kontakt@vivigo.pl',
      hours: 'Pn-Pt 8:00-22:00, sob. 9:00-17:00, ndz. handlowe 10:00-18:00',
    },
    items: [
      {
        id: 'faq-vivigo-1',
        question: 'Jak zalogować się do Vivigo?',
        answer:
          'Wejdź na oficjalną stronę Vivigo i wybierz "Zaloguj się". Oficjalny kontakt prowadzi do panelu klienta. Loguj się wyłącznie przez domenę vivigo.pl lub oficjalny adres panelu, a nie przez link z przypadkowego SMS-a czy reklamy.',
      },
      {
        id: 'faq-vivigo-2',
        question: 'Nie mogę zalogować się do profilu Vivigo - co zrobić?',
        answer:
          'Sprawdź, czy wpisujesz dane przypisane do rejestracji i czy korzystasz z właściwego numeru telefonu lub adresu e-mail. Użyj opcji odzyskiwania dostępu widocznej w panelu. Jeśli problem nie ustępuje, skontaktuj się z obsługą pod numerem 660 600 700 lub przez kontakt@vivigo.pl.',
      },
      {
        id: 'faq-vivigo-3',
        question: 'Jaki jest kontakt telefoniczny do Vivigo?',
        answer:
          'Na oficjalnej stronie kontaktowej podany jest numer 660 600 700. Obsługa pracuje standardowo w dni powszednie 8:00-22:00, w soboty 9:00-17:00, a w niedziele handlowe 10:00-18:00. Godziny mogą się zmieniać w święta.',
      },
      {
        id: 'faq-vivigo-4',
        question: 'Jaki jest adres e-mail Vivigo?',
        answer:
          'Oficjalny adres obsługi klienta to kontakt@vivigo.pl. Firma ostrzega przed podszywaniem się pod jej pracowników i wskazuje, że oficjalna korespondencja powinna pochodzić z domeny vivigo.pl. Sprawdź pełny adres nadawcy, nie tylko wyświetlaną nazwę.',
      },
      {
        id: 'faq-vivigo-5',
        question: 'Gdzie znaleźć dane do przelewu dla Vivigo?',
        answer:
          'Wejdź na stronę Kontakt i wybierz bank, w którym masz konto. Serwis pokazuje rachunek oraz właściwy tytuł przelewu dla rejestracji lub spłaty. Przed wysłaniem pieniędzy porównaj dane z profilem klienta i umową - nie korzystaj z numeru rachunku podanego przez nieznanego rozmówcę.',
      },
      {
        id: 'faq-vivigo-6',
        question: 'Czy Vivigo ma aplikację mobilną?',
        answer:
          'Tak. Oficjalna aplikacja Vivigo jest dostępna na Androida i iOS. Z jej poziomu można korzystać z profilu klienta i składać wniosek. Pobieraj aplikację wyłącznie z Google Play lub App Store, po sprawdzeniu wydawcy.',
      },
      {
        id: 'faq-vivigo-7',
        question: 'Czy Vivigo działa w weekend i w nocy?',
        answer:
          'Wniosek online można rozpocząć poza standardowymi godzinami pracy biura. Nie oznacza to jednak gwarancji decyzji i wpływu środków o każdej porze. Ostateczny czas zależy m.in. od weryfikacji i obsługi przelewów przez bank odbiorcy.',
      },
      {
        id: 'faq-vivigo-8',
        question: 'Do jakiej kwoty można dostać pierwszą darmową pożyczkę w Vivigo?',
        answer:
          'Bieżąca strona oferty promuje pierwszą pożyczkę do 5 000 zł na 61 dni z RRSO 0%. Sprawdź aktualny suwak i podsumowanie przed zaakceptowaniem umowy - limit dostępny dla konkretnego wniosku może zależeć od oceny klienta.',
      },
      {
        id: 'faq-vivigo-9',
        question: 'Czy darmowa pożyczka Vivigo naprawdę nic nie kosztuje?',
        answer:
          'W przykładzie promocyjnym 0% kwota do spłaty jest równa kwocie wypłaconej, bez odsetek i prowizji. Warunkiem utrzymania promocji jest terminowa spłata zgodnie z umową. Przed podpisaniem sprawdź, czy Twoja indywidualna propozycja rzeczywiście pokazuje RRSO 0% i koszt całkowity 0 zł.',
      },
      {
        id: 'faq-vivigo-10',
        question: 'Co zrobić, gdy nie mogę spłacić Vivigo w terminie?',
        answer:
          'Nie czekaj do dnia po terminie. Skontaktuj się z Vivigo oficjalnym kanałem, opisz sytuację i zapytaj o dostępne rozwiązania. Nie zakładaj, że termin można automatycznie przesunąć lub że refinansowanie będzie dostępne - decydują umowa i indywidualna oferta.',
      },
    ],
    sources: [
      { label: 'Kontakt i dane do przelewu', url: 'https://www.vivigo.pl/kontakt' },
      { label: 'Pierwsza pożyczka 0%', url: 'https://www.vivigo.pl/pozyczka/pierwsza-pozyczka-za-darmo' },
      { label: 'Aplikacja i obsługa', url: 'https://www.vivigo.pl/moje-finanse/wygodna-pozyczka' },
      { label: 'Pożyczka online 24h', url: 'https://www.vivigo.pl/pozyczka/szybkie-pozyczki-online' },
    ],
  },
  {
    offerId: 'kuki',
    brand: 'Kuki',
    subtitle: 'Logowanie, darmowa promocja, kontakt, spłata i windykacja',
    quickFacts:
      'Kuki prowadzi serwis obsługiwany przez Fincapital sp. z o.o. Darmowa pierwsza pożyczka jest dostępna dla nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci zobowiązanie terminowo. Maksymalna pierwsza kwota na stronie FAQ to 7 000 zł.',
    importantNote:
      'W Kuki promocja 0% nie obejmuje niższych progów kwotowych - oficjalne FAQ wymaga kwoty co najmniej 7 000 zł. Przed akceptacją sprawdź całkowity koszt w swojej propozycji.',
    contact: {
      phone: '22 349 94 10',
      email: 'info@kuki.pl',
      hours: 'Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00',
      collections: '22 349 94 12 · windykacja@kuki.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)',
    },
    items: [
      {
        id: 'faq-kuki-1',
        question: 'Jak zalogować się do Kuki?',
        answer:
          'Wejdź na kuki.pl i wybierz "Zaloguj". Korzystaj z profilu utworzonego podczas rejestracji. Jeśli trafiasz na stronę o ciastkach, kawiarni lub podobnej nazwie, sprawdź adres - właściwy serwis pożyczkowy działa pod domeną kuki.pl.',
      },
      {
        id: 'faq-kuki-2',
        question: 'Jakie są warunki darmowej pożyczki w Kuki?',
        answer:
          'Według aktualnego FAQ darmowa pierwsza pożyczka jest dla osoby, która nie ma jeszcze pożyczki w Kuki, zaciągnie ją na co najmniej 7 000 zł i spłaci w terminie. Oznacza to, że promocja obejmuje kwotę 7 000 zł, a nie niższe kwoty.',
      },
      {
        id: 'faq-kuki-3',
        question: 'Ile można pożyczyć w Kuki i na jak długo?',
        answer:
          'Oficjalne FAQ wskazuje maksymalną pierwszą pożyczkę 7 000 zł. Standardowy produkt to krótkoterminowa chwilówka, a dokładny termin spłaty i koszt powinny być widoczne w kalkulatorze oraz umowie konkretnego wniosku. Nie przenoś warunków promocji na kolejne pożyczki.',
      },
      {
        id: 'faq-kuki-4',
        question: 'Jaki jest telefon i e-mail do Kuki?',
        answer:
          'Biuro Obsługi Klienta: 22 349 94 10, info@kuki.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota-niedziela 9:00-17:00. Aktualne dane są publikowane na stronie Kontakt.',
      },
      {
        id: 'faq-kuki-5',
        question: 'Jaki jest kontakt do windykacji Kuki?',
        answer:
          'Oficjalna strona podaje osobny Dział Windykacji: 22 349 94 12 oraz windykacja@kuki.pl. Godziny: poniedziałek-piątek 8:00-18:00 i sobota 9:00-17:00. Jeżeli przewidujesz problem ze spłatą, zgłoś go możliwie wcześnie.',
      },
      {
        id: 'faq-kuki-6',
        question: 'Gdzie znaleźć numer konta do spłaty Kuki?',
        answer:
          'Na stronie Kontakt wybierz bank, a do przelewu użyj właściwego rachunku i tytułu z numerem pożyczki. Numer identyfikacyjny znajdziesz po zalogowaniu do Profilu Klienta. Nie kopiuj danych z forów ani ze starych artykułów.',
      },
      {
        id: 'faq-kuki-7',
        question: 'Czy Kuki podejmuje decyzje i wypłaca pieniądze 24/7?',
        answer:
          'Kuki informuje, że dzięki Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą działać całodobowo, także w weekendy i święta. To nie jest gwarancja przelewu natychmiastowego dla każdego banku ani całodobowej pracy konsultantów.',
      },
      {
        id: 'faq-kuki-8',
        question: 'Czy można mieć dwie aktywne pożyczki w Kuki?',
        answer:
          'FAQ Kuki wskazuje, że jednocześnie można mieć tylko jedną aktywną pożyczkę w tym serwisie. O kolejną można ubiegać się po spłacie poprzedniej; nowa decyzja nadal zależy od oceny kredytowej.',
      },
      {
        id: 'faq-kuki-9',
        question: 'Czy posiadanie kredytu w innym banku wyklucza Kuki?',
        answer:
          'Samo posiadanie innego kredytu nie jest według FAQ automatyczną przeszkodą, jeśli nie ma opóźnień w spłacie. Kuki nadal ocenia zdolność kredytową i historię zobowiązań - aktywny kredyt może wpływać na decyzję.',
      },
      {
        id: 'faq-kuki-10',
        question: 'Co zrobić, gdy mam zaległość w Kuki?',
        answer:
          'Skontaktuj się z Działem Windykacji pod numerem 22 349 94 12 lub adresem windykacja@kuki.pl. Zapytaj o saldo i możliwy sposób uregulowania zadłużenia. Refinansowanie ani zmiana terminu nie są automatycznym prawem - sprawdź warunki umowy i każdą nową propozycję.',
      },
    ],
    sources: [
      { label: 'Kontakt, windykacja i rachunki', url: 'https://www.kuki.pl/kontakt' },
      { label: 'Oficjalne FAQ', url: 'https://www.kuki.pl/pytania-i-odpowiedzi' },
      { label: 'Jak spłacić pożyczkę', url: 'https://www.kuki.pl/pozyczka/jak-splacic' },
    ],
  },
  {
    offerId: 'wonga',
    brand: 'Wonga',
    subtitle: 'Pierwsza pożyczka 0%, infolinia, konto, aplikacja i pożyczki na raty',
    quickFacts:
      'Wonga oferuje nowym klientom pierwszą pożyczkę krótkoterminową do 6 000 zł na 61 dni z kosztem 0 zł. Osobnym produktem jest Wonga Limit - odnawialny limit obsługiwany w aplikacji, z innymi zasadami i kosztami.',
    importantNote:
      'Numery do obsługi pożyczek i do Wonga Limit są różne. Nie myl chwilówki na 61 dni z limitem odnawialnym ani z pożyczką ratalną.',
    contact: {
      phone: '22 388 88 88 / 660 168 100',
      email: 'kontakt@wonga.pl',
      hours: 'Pn-Pt 8:00-20:00, sob. 9:00-17:00 (poza dniami wolnymi)',
    },
    items: [
      {
        id: 'faq-wonga-1',
        question: 'Jak zalogować się do Wonga?',
        answer:
          'Wejdź na oficjalne wonga.pl i wybierz logowanie do konta. Kolejne wnioski o pożyczkę można składać z poziomu konta klienta. Nie korzystaj z linków do logowania otrzymanych od nieznanych osób.',
      },
      {
        id: 'faq-wonga-2',
        question: 'Jaki jest numer telefonu do Wonga?',
        answer:
          'W sprawach pożyczek Wonga podaje numery 22 388 88 88 oraz 660 168 100, a także adres kontakt@wonga.pl. Obsługa pracuje poniedziałek-piątek 8:00-20:00 i soboty 9:00-17:00, z wyjątkiem dni ustawowo wolnych od pracy.',
      },
      {
        id: 'faq-wonga-3',
        question: 'Jaki numer ma Wonga Limit i aplikacja?',
        answer:
          'W sprawach limitu odnawialnego i aplikacji Wonga wskazuje oddzielny numer 788 000 038 oraz adres kontakt@wongapay.pl. To inna linia niż obsługa tradycyjnej pożyczki krótkoterminowej.',
      },
      {
        id: 'faq-wonga-4',
        question: 'Czy pierwsza pożyczka w Wonga jest darmowa?',
        answer:
          'Oficjalna strona promocji wskazuje koszt 0 zł dla pierwszej pożyczki krótkoterminowej na 61 dni, w kwocie od 100 do 6 000 zł. Warunki dotyczą nowego klienta i konkretnej oferty krótkoterminowej, a nie wszystkich produktów Wonga.',
      },
      {
        id: 'faq-wonga-5',
        question: 'Czy kolejna pożyczka w Wonga też jest darmowa?',
        answer:
          'Nie należy tego zakładać. Wonga podaje, że koszt kolejnych ofert jest ustalany indywidualnie, a standardowa kolejna pożyczka krótkoterminowa może mieć prowizję i odsetki. Przed akceptacją porównaj kwotę wypłaty z całkowitą kwotą do spłaty.',
      },
      {
        id: 'faq-wonga-6',
        question: 'Dlaczego Wonga proponuje mi dwie pożyczki?',
        answer:
          'Wonga wyjaśnia, że w niektórych ofertach prowizję można opłacić z własnych środków albo sfinansować oddzielną pożyczką na kwotę prowizji. Jeśli widzisz dwa zobowiązania, sprawdź, czy jedno nie służy wyłącznie pokryciu prowizji i jaka będzie łączna kwota do spłaty.',
      },
      {
        id: 'faq-wonga-7',
        question: 'Czym różni się Wonga Limit od chwilówki?',
        answer:
          'Chwilówka to pożyczka krótkoterminowa z określonym terminem zwrotu. Wonga Limit jest odnawialnym limitem powiązanym z aplikacją i kartą płatniczą; korzystanie z wykorzystanej kwoty może generować prowizje i odsetki. Warunki Limit trzeba czytać osobno.',
      },
      {
        id: 'faq-wonga-8',
        question: 'Czy Wonga wypłaca pieniądze tego samego dnia?',
        answer:
          'Wonga informuje o decyzji w kilka minut, ale czas wpływu pieniędzy zależy od dostępności przelewów natychmiastowych w banku klienta. Szybka decyzja nie jest równoznaczna z gwarancją, że środki pojawią się w każdej instytucji w kilka minut.',
      },
      {
        id: 'faq-wonga-9',
        question: 'Jak spłacić pożyczkę Wonga?',
        answer:
          'Zaloguj się na konto i sprawdź aktualną kwotę, termin oraz dane do płatności. Przelew wykonaj dokładnie według instrukcji z profilu lub umowy, podając identyfikator zobowiązania. Zachowaj potwierdzenie płatności do czasu zaksięgowania.',
      },
      {
        id: 'faq-wonga-10',
        question: 'Gdzie sprawdzić opinie o Wonga i jak je oceniać?',
        answer:
          'Porównuj opinie z kilku niezależnych źródeł i sprawdzaj, czy dotyczą chwilówki, pożyczki ratalnej czy Wonga Limit. Najbardziej użyteczne są komentarze opisujące całkowity koszt, obsługę reklamacji i sposób rozliczenia spłaty, a nie same oceny gwiazdkowe.',
      },
    ],
    sources: [
      { label: 'Kontakt Wonga', url: 'https://www.wonga.pl/kontakt/' },
      { label: 'Darmowa pierwsza pożyczka', url: 'https://www.wonga.pl/okazje/' },
      { label: 'Pożyczki na raty', url: 'https://www.wonga.pl/na-raty' },
      { label: 'Produkty i Wonga Limit', url: 'https://www.wonga.pl/dostepnosc' },
    ],
  },
  {
    offerId: 'pozyczka-plus',
    brand: 'Pożyczka Plus',
    subtitle: 'Pośrednik, promocja 0%, decyzja, przelew, refinansowanie i kontakt',
    quickFacts:
      'Pożyczka Plus jest serwisem pośrednictwa kredytowego prowadzonym przez Aventus Group sp. z o.o. Umowę zawiera się z pożyczkodawcą wskazanym w propozycji/umowie. Pierwsza oferta promocyjna 0% obejmuje kwoty 2 100-8 000 zł na 30 dni.',
    importantNote:
      'Pożyczka Plus nie jest nazwą jednego bezpośredniego kredytodawcy. Przed akceptacją sprawdź nazwę pożyczkodawcy na umowie. Jeśli po ocenie otrzymasz kwotę niższą niż 2 100 zł, oferta może być już płatna.',
    contact: {
      phone: '85 871 00 52',
      email: 'info@pozyczkaplus.pl',
      hours: 'Pn-Pt 8:00-20:00, sob. 8:00-18:00',
    },
    items: [
      {
        id: 'faq-pozyczka-plus-1',
        question: 'Co to za firma Pożyczka Plus - bank czy firma pożyczkowa?',
        answer:
          'Pożyczka Plus to serwis pośrednictwa kredytowego prowadzony przez Aventus Group sp. z o.o. Serwis współpracuje z pożyczkodawcami, m.in. Tusumi sp. z o.o. i Arena Finance sp. z o.o. Faktycznego kredytodawcę znajdziesz w formularzu informacyjnym i umowie.',
      },
      {
        id: 'faq-pozyczka-plus-2',
        question: 'Jak zalogować się do Pożyczka Plus?',
        answer:
          'Na oficjalnej stronie wybierz "Zaloguj" lub "Profil Klienta". W profilu sprawdzisz status wniosku, szczegóły pożyczki, termin płatności, dokumenty i - jeśli została udostępniona - ofertę refinansowania.',
      },
      {
        id: 'faq-pozyczka-plus-3',
        question: 'Na czym polega darmowa pożyczka Pożyczka Plus?',
        answer:
          'Aktualna strona oferty pokazuje pierwszą pożyczkę 2 100-8 000 zł na 30 dni z RRSO 0% dla nowych klientów. Kwoty poniżej 2 100 zł są opisane jako płatne, a kolejne pożyczki mogą być droższe. Ostateczne warunki zależą od pożyczkodawcy i umowy.',
      },
      {
        id: 'faq-pozyczka-plus-4',
        question: 'Dlaczego zaproponowano mi kwotę poniżej 2 100 zł?',
        answer:
          'Pośrednik przekazuje wniosek do pożyczkodawcy, który ocenia zdolność kredytową. Oficjalne FAQ ostrzega, że klient może otrzymać propozycję niższą od wnioskowanej; jeśli kwota spadnie poniżej 2 100 zł, nie obejmuje jej promocja 0%. Nie akceptuj propozycji, zanim nie sprawdzisz kosztu całkowitego.',
      },
      {
        id: 'faq-pozyczka-plus-5',
        question: 'Jaki jest kontakt do Pożyczka Plus?',
        answer:
          'Biuro Obsługi Klienta: 85 871 00 52, adres info@pozyczkaplus.pl. Opublikowane godziny to poniedziałek-piątek 8:00-20:00 oraz sobota 8:00-18:00. Dane i ewentualne zmiany świąteczne sprawdzisz na stronie Kontakt.',
      },
      {
        id: 'faq-pozyczka-plus-6',
        question: 'Ile czeka się na decyzję i wypłatę w Pożyczka Plus?',
        answer:
          'Wniosek może być rozpatrywany przez pożyczkodawców 24/7, ale czas wpływu przelewu zależy od banku. Według FAQ pieniądze mogą zostać przekazane kilka minut po decyzji; jeśli odbierasz je w innym banku niż PKO BP, zwykle trzeba uwzględnić najbliższą sesję międzybankową.',
      },
      {
        id: 'faq-pozyczka-plus-7',
        question: 'Gdzie znaleźć dane do spłaty Pożyczka Plus?',
        answer:
          'Dane do wpłaty są dostępne po zalogowaniu w Profilu Klienta i na stronie Prosta spłata. W przypadku przelewu tradycyjnego serwis wskazuje Aventus Group sp. z o.o. jako odbiorcę, ale zawsze użyj aktualnego tytułu płatności i identyfikatora z profilu lub umowy.',
      },
      {
        id: 'faq-pozyczka-plus-8',
        question: 'Czy Pożyczka Plus oferuje refinansowanie?',
        answer:
          'Refinansowanie może pojawić się w Profilu Klienta, jeśli odpowiedni pożyczkodawca przygotuje taką propozycję. Wymaga złożenia wniosku i akceptacji warunków nowego finansowania. Nie jest automatycznym przedłużeniem terminu ani gwarantowaną usługą.',
      },
      {
        id: 'faq-pozyczka-plus-9',
        question: 'Co zrobić, gdy nie mam pieniędzy na spłatę Pożyczka Plus?',
        answer:
          'Skontaktuj się z obsługą przed terminem płatności i sprawdź w profilu, czy widzisz ofertę refinansowania. Ustal, kto jest wierzycielem, jaka jest bieżąca kwota zadłużenia i jakie koszty mogą powstać po terminie. Nie ignoruj SMS-ów ani wezwań.',
      },
      {
        id: 'faq-pozyczka-plus-10',
        question: 'Jak sprawdzić, czy oferta Pożyczka Plus jest naprawdę darmowa?',
        answer:
          'W formularzu informacyjnym i umowie sprawdź RRSO, prowizję, odsetki, całkowity koszt oraz całkowitą kwotę do zapłaty. Dla oferty promocyjnej kwota do zapłaty powinna być równa kwocie wypłaconej, jeśli spełniasz wszystkie warunki promocji i spłacisz w terminie.',
      },
    ],
    sources: [
      { label: 'Kontakt i dane operatora', url: 'https://pozyczkaplus.pl/kontakt/' },
      { label: 'Oficjalne FAQ', url: 'https://pozyczkaplus.pl/pytania-i-odpowiedzi/?tab=wszystkie' },
      { label: 'Pierwsza pożyczka za darmo', url: 'https://pozyczkaplus.pl/pozyczki-przez-internet/pierwsza-pozyczka-za-darmo/' },
      { label: 'Jak pożyczać', url: 'https://pozyczkaplus.pl/jak-to-dziala/jak-pozyczac/' },
      { label: 'Prosta spłata', url: 'https://pozyczkaplus.pl/jak-to-dziala/prosta-splata/' },
    ],
  },
  {
    offerId: 'finbo',
    brand: 'Finbo',
    subtitle: 'Logowanie, promocja 7 000 zł, kontakt, dane do spłaty i windykacja',
    quickFacts:
      'Finbo działa pod marką Fincapital sp. z o.o. Darmowa pierwsza pożyczka jest warunkowana brakiem wcześniejszej pożyczki w Finbo, kwotą co najmniej 7 000 zł i terminową spłatą. Oficjalne FAQ podaje wiek 18-78 lat.',
    importantNote:
      'Finbo i Kuki mają tego samego operatora Fincapital, ale są osobnymi serwisami. Konto w jednym serwisie i regulamin promocji nie muszą przenosić się na drugi.',
    contact: {
      phone: '22 266 81 70',
      email: 'info@finbo.pl',
      hours: 'Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00',
      collections: '22 266 81 71 · windykacja@finbo.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)',
    },
    items: [
      {
        id: 'faq-finbo-1',
        question: 'Jak zalogować się do Finbo?',
        answer:
          'Wejdź na finbo.pl i wybierz "Zaloguj". Zaloguj się danymi utworzonymi podczas rejestracji. Numer pożyczki i dokumenty znajdziesz w Profilu Klienta; używaj tylko oficjalnej domeny.',
      },
      {
        id: 'faq-finbo-2',
        question: 'Jakie warunki trzeba spełnić, żeby dostać darmową pożyczkę w Finbo?',
        answer:
          'Oficjalne FAQ wymienia trzy warunki: nie mieć jeszcze pożyczki w Finbo, otrzymać pożyczkę w wysokości co najmniej 7 000 zł oraz spłacić ją w terminie. Jeżeli zaproponowana kwota będzie mniejsza, sprawdź warunki cenowe w formularzu umowy.',
      },
      {
        id: 'faq-finbo-3',
        question: 'Kto może ubiegać się o pożyczkę Finbo?',
        answer:
          'Według FAQ kandydat powinien mieć 18-78 lat, ważny dowód, własny telefon komórkowy i osobisty rachunek bankowy, polskie obywatelstwo oraz miejsce zamieszkania w Polsce i pełną zdolność do czynności prawnych. Nadal wymagana jest pozytywna ocena zdolności kredytowej.',
      },
      {
        id: 'faq-finbo-4',
        question: 'Jaki jest numer telefonu do Finbo?',
        answer:
          'Biuro Obsługi Klienta: 22 266 81 70, e-mail: info@finbo.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota i niedziela 9:00-17:00. Wnioski i automatyczne wypłaty mogą mieć szerszą dostępność niż konsultanci.',
      },
      {
        id: 'faq-finbo-5',
        question: 'Jaki jest kontakt do windykacji Finbo?',
        answer:
          'Oficjalny Dział Windykacji: 22 266 81 71 oraz windykacja@finbo.pl. Godziny: poniedziałek-piątek 8:00-18:00, sobota 9:00-17:00. Jeżeli nie możesz spłacić zobowiązania, skontaktuj się przed upływem terminu.',
      },
      {
        id: 'faq-finbo-6',
        question: 'Gdzie znaleźć numer rachunku do spłaty Finbo?',
        answer:
          'Na stronie Kontakt wybierz bank, a w tytule przelewu podaj numer pożyczki, który znajdziesz po zalogowaniu. Przy wątpliwościach porównaj dane z umową. Nie używaj rachunku znalezionego w komentarzach, na forum lub w starej kopii strony.',
      },
      {
        id: 'faq-finbo-7',
        question: 'Dlaczego Finbo prosi o przelew weryfikacyjny 1 grosz?',
        answer:
          'FAQ wyjaśnia, że opłata rejestracyjna 0,01 zł ma być wykonana z osobistego rachunku bankowego, którego dane odpowiadają formularzowi. Służy to potwierdzeniu zgodności danych. Nie przelewaj większej kwoty ani na rachunek przekazany poza oficjalnym procesem.',
      },
      {
        id: 'faq-finbo-8',
        question: 'Czy Finbo działa 24/7 i wypłaca w weekend?',
        answer:
          'Finbo informuje, że przy wykorzystaniu Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą działać całą dobę, 7 dni w tygodniu i w święta. Dostępność zależy od banku, poprawnej weryfikacji i systemu przelewów.',
      },
      {
        id: 'faq-finbo-9',
        question: 'Co grozi za opóźnienie w spłacie Finbo?',
        answer:
          'Oficjalna strona wskazuje możliwość naliczenia odsetek za opóźnienie oraz działań windykacyjnych, a w określonych ustawą przypadkach także przekazania danych do biur informacji gospodarczej. Dokładne kwoty i warunki sprawdź w umowie; przy problemie zadzwoń do windykacji.',
      },
      {
        id: 'faq-finbo-10',
        question: 'Czy Finbo może refinansować pożyczkę?',
        answer:
          'Nie należy zakładać, że refinansowanie będzie zawsze dostępne. Sprawdź swój Profil Klienta i zapytaj obsługę, czy istnieje konkretna propozycja. Przed zaakceptowaniem nowej umowy policz łączny koszt i upewnij się, że nie powstaje kolejne zobowiązanie ponad Twoje możliwości.',
      },
    ],
    sources: [
      { label: 'Kontakt i windykacja', url: 'https://www.finbo.pl/kontakt' },
      { label: 'Oficjalne FAQ', url: 'https://www.finbo.pl/pytania-i-odpowiedzi' },
      { label: 'Jak spłacić pożyczkę', url: 'https://www.finbo.pl/pozyczka/jak-splacic' },
    ],
  },
  {
    offerId: 'provident-nachwile',
    brand: 'Provident naChwile',
    subtitle: 'naChwile 0%, telefon, logowanie, ProviGo, spłata i zaległości',
    quickFacts:
      'Aktualna oferta Provident "naChwile" jest dostępna dla nowych klientów: 500-6 000 zł, 61 dni, RRSO 0% przy terminowej spłacie. Aplikacja ProviGo służy do zarządzania produktami i podglądu danych, ale nie umożliwia dokonywania płatności.',
    importantNote:
      'Provident ma różne produkty - chwilówkę naChwile, pożyczki ratalne, kartę i produkty obsługiwane z Doradcą. Nie przenoś kosztów i zasad jednego produktu na drugi.',
    contact: {
      phone: '+48 600 400 101',
      email: 'bok@provident.pl (reklamacje: 600 400 150)',
      hours: 'Pn-Pt 8:00-21:00, sob. 9:00-17:00',
    },
    items: [
      {
        id: 'faq-provident-nachwile-1',
        question: 'Jak zalogować się do Provident?',
        answer:
          'Dla obsługi produktów online korzystaj z oficjalnego Portalu Klienta lub aplikacji ProviGo, zależnie od rodzaju umowy. Pobieraj ProviGo tylko z Google Play lub App Store i aktywuj ją zgodnie z instrukcją Provident.',
      },
      {
        id: 'faq-provident-nachwile-2',
        question: 'Czym jest aplikacja ProviGo i do czego służy?',
        answer:
          'ProviGo pozwala zarządzać pożyczką lub kartą, sprawdzać saldo, historię spłat, datę kolejnej wpłaty, dane Doradcy oraz aktualne informacje o produktach. Aplikacja jest bezpłatna i chroniona PIN-em; może obsługiwać także logowanie biometryczne.',
      },
      {
        id: 'faq-provident-nachwile-3',
        question: 'Czy można spłacić pożyczkę Provident w aplikacji ProviGo?',
        answer:
          'Nie. Oficjalne FAQ aplikacji wskazuje, że ProviGo nie realizuje płatności. Spłatę należy wykonać zgodnie z umową - np. przelewem na wskazany rachunek lub przez Doradcę, jeżeli taka forma dotyczy Twojego produktu.',
      },
      {
        id: 'faq-provident-nachwile-4',
        question: 'Jaki jest telefon do Provident?',
        answer:
          'Oficjalna strona Kontakt podaje numer +48 600 400 101 dla obsługi klienta. Opublikowane godziny pracy to poniedziałek-piątek 8:00-21:00 i sobota 9:00-17:00.',
      },
      {
        id: 'faq-provident-nachwile-5',
        question: 'Gdzie zgłosić reklamację w Provident?',
        answer:
          'Na stronie kontaktowej Provident wskazuje m.in. adres bok@provident.pl oraz numer 600 400 150 dla reklamacji. W zgłoszeniu opisz konkretny produkt, daty i oczekiwane rozwiązanie, zachowując potwierdzenie wysłania.',
      },
      {
        id: 'faq-provident-nachwile-6',
        question: 'Na czym polega darmowa pożyczka naChwile?',
        answer:
          'Provident promuje pożyczkę dla nowych klientów w kwocie 500-6 000 zł na 61 dni z RRSO 0%. Przy terminowej spłacie całkowity koszt wynosi 0 zł. Przed podpisaniem sprawdź indywidualny formularz informacyjny oraz kwotę do oddania.',
      },
      {
        id: 'faq-provident-nachwile-7',
        question: 'Jakie warunki trzeba spełnić, aby dostać naChwile?',
        answer:
          'Provident wskazuje pełnoletność, ważny dowód, adres e-mail, telefon i własne konto bankowe. Firma ocenia zdolność kredytową i może wymagać potwierdzenia dochodu zależnie od oceny klienta i kwoty. Samo złożenie wniosku nie gwarantuje przyznania pożyczki.',
      },
      {
        id: 'faq-provident-nachwile-8',
        question: 'Czy pieniądze z Provident mogą być na koncie w 15 minut?',
        answer:
          'Provident deklaruje możliwość wypłaty nawet w 15 minut od pozytywnej decyzji i potwierdzenia danych. Rzeczywisty czas zależy od procesu weryfikacji i dostępności przelewu natychmiastowego w banku klienta.',
      },
      {
        id: 'faq-provident-nachwile-9',
        question: 'Czy Provident wypłaca pożyczki w weekend?',
        answer:
          'Możliwość otrzymania pieniędzy w weekend zależy od banku i dostępności przelewów natychmiastowych na Twoim rachunku. Nie wszystkie banki księgują przelewy w sobotę, niedzielę lub święto.',
      },
      {
        id: 'faq-provident-nachwile-10',
        question: 'Co zrobić, gdy nie mogę spłacić raty Provident?',
        answer:
          'Skontaktuj się z Provident jak najwcześniej i zapytaj o procedurę dotyczącą Twojej umowy. Dostępne rozwiązania zależą od produktu i sytuacji. W przypadku trudności z płatnością nie opieraj się wyłącznie na ProviGo - aplikacja pokazuje dane, ale nie realizuje spłaty.',
      },
    ],
    sources: [
      { label: 'Kontakt Provident', url: 'https://www.provident.pl/kontakt' },
      { label: 'Pierwsza pożyczka za darmo', url: 'https://www.provident.pl/pierwsza-pozyczka-za-darmo' },
      { label: 'Pożyczka online i FAQ', url: 'https://www.provident.pl/pozyczka-internetowa' },
      { label: 'Aplikacja ProviGo', url: 'https://www.provident.pl/provigo' },
    ],
  },
  {
    offerId: 'miloan',
    brand: 'MiLoan',
    subtitle: 'Logowanie, pierwsza pożyczka, MiLoan Card, BIK, spłata i kontakt',
    quickFacts:
      'MiLoan oferuje nowym klientom pierwszą pożyczkę promocyjną do 3 000 zł na 30 dni z RRSO 0%, przy spełnieniu warunków i terminowej spłacie. Wiek wskazany w FAQ: 21-75 lat. MiLoan Card to osobny produkt i osobny podmiot obsługujący.',
    importantNote:
      'Nie myl pożyczki MiLoan z kartą MiLoan Card. Dla pożyczki MiLoan kontakt to +48 533 100 533; karta ma odrębną obsługę i odrębnego kredytodawcę.',
    contact: {
      phone: '+48 533 100 533',
      email: 'obslugaklienta@miloan.pl',
      hours: 'Pn-Pt 8:00-19:00',
    },
    items: [
      {
        id: 'faq-miloan-1',
        question: 'Jak zalogować się do MiLoan?',
        answer:
          'Wejdź na miloan.pl i otwórz Profil Klienta. Przy pierwszej pożyczce trzeba najpierw zarejestrować się i przejść weryfikację, a przy kolejnej można zalogować się do profilu, wybrać kwotę oraz okres i złożyć wniosek.',
      },
      {
        id: 'faq-miloan-2',
        question: 'Czy MiLoan i MiLoan Card to to samo?',
        answer:
          'Nie. Pożyczka na miloan.pl jest krótkoterminową pożyczką gotówkową. MiLoan Card to osobny produkt kartowy prezentowany w card.miloan.pl, z odrębnym kredytodawcą i osobną infolinią. Przed kontaktem i płatnością sprawdź, którą umowę posiadasz.',
      },
      {
        id: 'faq-miloan-3',
        question: 'Ile wynosi darmowa pierwsza pożyczka w MiLoan?',
        answer:
          'Oficjalna strona promocji wskazuje darmową pierwszą pożyczkę do 3 000 zł na 30 dni z RRSO 0%. Oferta jest dla nowych klientów i wymaga terminowej spłaty. Dostępna kwota zależy także od oceny wniosku.',
      },
      {
        id: 'faq-miloan-4',
        question: 'Kto może ubiegać się o pożyczkę w MiLoan?',
        answer:
          'FAQ MiLoan wskazuje wiek 21-75 lat, polskie obywatelstwo i stałe zamieszkanie w Polsce, osobisty rachunek bankowy, aktywny telefon oraz rejestrację. Firma sprawdza zdolność kredytową i bazy informacji gospodarczej oraz BIK.',
      },
      {
        id: 'faq-miloan-5',
        question: 'Jaki jest telefon i e-mail do MiLoan?',
        answer:
          'Kontakt do obsługi pożyczki: +48 533 100 533, e-mail obslugaklienta@miloan.pl. Oficjalna strona Kontakt podaje godziny poniedziałek-piątek 8:00-19:00. W sprawie karty MiLoan Card użyj numeru wskazanego na stronie card.miloan.pl.',
      },
      {
        id: 'faq-miloan-6',
        question: 'Jak spłacić pożyczkę MiLoan?',
        answer:
          'Zaloguj się na miloan.pl i wybierz opcję "Spłać". Możesz skorzystać z szybkiego przelewu lub wykonać tradycyjny przelew według danych aktualnie podanych w profilu i FAQ. W tytule należy umieścić numer własnej pożyczki.',
      },
      {
        id: 'faq-miloan-7',
        question: 'Czy można spłacić MiLoan przed terminem?',
        answer:
          'Tak. FAQ MiLoan wskazuje możliwość wcześniejszej spłaty w dowolnym momencie. Zaloguj się do profilu i wybierz "Spłać", aby zobaczyć kwotę aktualną na dzień płatności.',
      },
      {
        id: 'faq-miloan-8',
        question: 'Czy MiLoan sprawdza BIK?',
        answer:
          'Tak. MiLoan informuje o sprawdzaniu BIK oraz baz ERIF, BIG InfoMonitor, KRD i platformy wymiany informacji pożyczkowej. Negatywne dane mogą wpłynąć na decyzję; nie oznacza to, że każdy przypadek jest oceniany identycznie.',
      },
      {
        id: 'faq-miloan-9',
        question: 'Czy można mieć kilka aktywnych pożyczek w MiLoan?',
        answer:
          'Nie. Oficjalne FAQ wskazuje, że jednocześnie można posiadać tylko jedną aktywną pożyczkę w MiLoan. O kolejną można ubiegać się po potwierdzeniu spłaty poprzedniej.',
      },
      {
        id: 'faq-miloan-10',
        question: 'Co zrobić, jeśli nie mam na spłatę MiLoan?',
        answer:
          'Skontaktuj się z obsługą klienta pod numerem +48 533 100 533 lub adresem obslugaklienta@miloan.pl, najlepiej przed terminem. Poproś o aktualne saldo, konsekwencje opóźnienia i dostępne opcje. Nie zakładaj, że firma automatycznie przedłuży pożyczkę.',
      },
    ],
    sources: [
      { label: 'Kontakt MiLoan', url: 'https://miloan.pl/contacts' },
      { label: 'FAQ MiLoan', url: 'https://miloan.pl/faq' },
      { label: 'Darmowa pierwsza pożyczka', url: 'https://miloan.pl/static/darmowe-chwilowki' },
      { label: 'MiLoan Card - kontakt', url: 'https://card.miloan.pl/contacts/' },
      { label: 'Informacje o karcie MiLoan', url: 'https://card.miloan.pl/info' },
    ],
  },
  {
    offerId: 'oros',
    brand: 'Oros',
    subtitle: 'Pożyczka do 7 000 zł, promocja, logowanie, kontakt i windykacja',
    quickFacts:
      'Oros działa w ramach Fincapital sp. z o.o. Oficjalne FAQ określa promocję 0% jako ofertę dla nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci w terminie. Maksymalna pierwsza pożyczka w FAQ również wynosi 7 000 zł.',
    importantNote:
      'Warunek "co najmniej 7 000 zł" przy maksymalnej pierwszej kwocie 7 000 zł oznacza, że promocja 0% obejmuje w praktyce kwotę 7 000 zł.',
    contact: {
      phone: '22 153 00 01',
      email: 'info@oros.pl',
      hours: 'Pn-Pt 8:00-20:00, sob.-ndz. 9:00-17:00',
      collections: '22 153 00 02 · windykacja@oros.pl (Pn-Pt 8:00-18:00, sob. 9:00-17:00)',
    },
    items: [
      {
        id: 'faq-oros-1',
        question: 'Jak zalogować się do Oros?',
        answer:
          'Wejdź na oros.pl i kliknij "Zaloguj". Profil Klienta służy do obsługi wniosku i sprawdzenia informacji o pożyczce. Jeżeli nie możesz wejść na konto, korzystaj z oficjalnych opcji odzyskania dostępu i kontaktu ze strony Oros.',
      },
      {
        id: 'faq-oros-2',
        question: 'Czy pierwsza pożyczka w Oros jest darmowa?',
        answer:
          'Tak, według oficjalnego FAQ promocja obejmuje nowego klienta, który pożyczy co najmniej 7 000 zł i spłaci zobowiązanie w terminie. Maksymalna pierwsza pożyczka wynosi 7 000 zł, więc promocja 0% dotyczy wyłącznie tej kwoty.',
      },
      {
        id: 'faq-oros-3',
        question: 'Kto może ubiegać się o pożyczkę Oros?',
        answer:
          'FAQ wskazuje wiek 18-78 lat, ważny dowód, własny telefon komórkowy, osobisty rachunek bankowy, polskie obywatelstwo, miejsce zamieszkania w Polsce i pełną zdolność do czynności prawnych. Ostateczna decyzja zależy od oceny kredytowej.',
      },
      {
        id: 'faq-oros-4',
        question: 'Jaki jest telefon do Oros?',
        answer:
          'Biuro Obsługi Klienta: 22 153 00 01, e-mail: info@oros.pl. Godziny: poniedziałek-piątek 8:00-20:00, sobota-niedziela 9:00-17:00. W święta godziny mogą się zmieniać.',
      },
      {
        id: 'faq-oros-5',
        question: 'Jaki jest numer do windykacji Oros?',
        answer:
          'Oficjalny Dział Windykacji Oros podaje numer 22 153 00 02 i adres windykacja@oros.pl. Godziny pracy: poniedziałek-piątek 8:00-18:00, sobota 9:00-17:00. W sprawie zaległości kontaktuj się bezpośrednio z tym działem.',
      },
      {
        id: 'faq-oros-6',
        question: 'Gdzie znaleźć dane do przelewu dla Oros?',
        answer:
          'Na stronie Kontakt wybierz bank, aby wyświetlić właściwy numer rachunku. W tytule przelewu wpisz numer pożyczki zgodnie z instrukcją. Odbiorcą jest Fincapital sp. z o.o. - nie przelewaj środków na rachunek przesłany przez osobę podającą się za windykatora bez weryfikacji.',
      },
      {
        id: 'faq-oros-7',
        question: 'Czy Oros podejmuje decyzje i wypłaca pieniądze 24/7?',
        answer:
          'Serwis informuje, że przy użyciu Autopay i Kontomatik dla większości banków decyzje i wypłaty mogą być obsługiwane całodobowo, także w weekendy i święta. Sama infolinia działa w ograniczonych godzinach, a przelew zależy od banku i poprawnej weryfikacji.',
      },
      {
        id: 'faq-oros-8',
        question: 'Czy można mieć dwie pożyczki w Oros?',
        answer:
          'Nie. FAQ wskazuje, że jednocześnie można mieć tylko jedną aktywną pożyczkę w Oros. O kolejną można ubiegać się po spłaceniu poprzedniej.',
      },
      {
        id: 'faq-oros-9',
        question: 'Czy inne kredyty wykluczają pożyczkę Oros?',
        answer:
          'Według FAQ samo posiadanie aktywnego kredytu lub pożyczki w innej instytucji nie musi wykluczać wniosku, jeżeli nie występują opóźnienia w spłacie. Oros nadal ocenia zdolność kredytową i może odmówić finansowania.',
      },
      {
        id: 'faq-oros-10',
        question: 'Co zrobić, gdy spóźnię się ze spłatą Oros?',
        answer:
          'Skontaktuj się z Działem Windykacji i poproś o aktualne saldo oraz sposób uregulowania należności. Opóźnienie może oznaczać utratę warunków promocji i dodatkowe koszty zgodnie z umową. Nie ignoruj wiadomości i wezwań.',
      },
    ],
    sources: [
      { label: 'Kontakt i windykacja', url: 'https://www.oros.pl/kontakt' },
      { label: 'Oficjalne FAQ Oros', url: 'https://www.oros.pl/pytania-i-odpowiedzi' },
    ],
  },
  {
    offerId: 'smart-pozyczka',
    brand: 'Smart Pożyczka',
    subtitle: 'Promocja 0%, logowanie, refinansowanie, dane do spłaty i kontakt',
    quickFacts:
      'Smart Pożyczka jest serwisem obsługiwanym przez Aventus Group sp. z o.o. Pierwsza pożyczka objęta promocją jest oferowana w przedziale 2 100-8 000 zł z RRSO 0%. Kwoty niższe niż 2 100 zł są płatne, a kolejne pożyczki mogą być droższe.',
    importantNote:
      'Serwis opisuje refinansowanie jako nową umowę u innego pożyczkodawcy, który spłaca dotychczasowe zobowiązanie. Oferta zależy od podmiotu refinansującego i nie jest automatycznym przesunięciem terminu.',
    contact: {
      phone: '85 871 00 49',
      email: 'info@smartpozyczka.pl',
      hours: 'Pn-Pt 8:00-20:00, sob. 8:00-18:00',
    },
    items: [
      {
        id: 'faq-smart-pozyczka-1',
        question: 'Jak zalogować się do Smart Pożyczka?',
        answer:
          'Wejdź na smartpozyczka.pl i wybierz Profil Klienta. Hasło ustawiasz podczas rejestracji. Jeżeli nie działa, użyj opcji "Zapomniałeś hasła?" i podaj numer telefonu lub e-mail z rejestracji; serwis informuje o wysłaniu nowego hasła SMS-em.',
      },
      {
        id: 'faq-smart-pozyczka-2',
        question: 'Co to za firma Smart Pożyczka - kto udziela pożyczki?',
        answer:
          'Stronę i obsługę serwisu prowadzi Aventus Group sp. z o.o., która występuje jako pośrednik kredytowy. Umowę zawierasz z pożyczkodawcą wskazanym w propozycji. Nazwę kredytodawcy oraz koszty sprawdź w formularzu informacyjnym i umowie.',
      },
      {
        id: 'faq-smart-pozyczka-3',
        question: 'Ile wynosi darmowa pożyczka Smart Pożyczka?',
        answer:
          'Aktualne FAQ i regulamin promocyjny wskazują przedział 2 100-8 000 zł dla pierwszej pożyczki objętej promocją 0%. Kwota 2 000 zł i niższe nie są objęte tą promocją. Warunkiem jest pozytywna decyzja i spełnienie zasad promocji.',
      },
      {
        id: 'faq-smart-pozyczka-4',
        question: 'Jaki jest kontakt telefoniczny do Smart Pożyczka?',
        answer:
          'Biuro Obsługi Klienta: 85 871 00 49, e-mail info@smartpozyczka.pl. Standardowe godziny opublikowane na stronie to poniedziałek-piątek 8:00-20:00 i sobota 8:00-18:00. W dni świąteczne mogą obowiązywać inne godziny.',
      },
      {
        id: 'faq-smart-pozyczka-5',
        question: 'Czy Smart Pożyczka wypłaca pieniądze w weekend?',
        answer:
          'Serwis podaje, że pożyczkodawca może zlecać wypłatę niezależnie od pory dnia, weekendu i świąt. Pojawienie się środków na rachunku zależy jednak od banku klienta i sesji przelewów.',
      },
      {
        id: 'faq-smart-pozyczka-6',
        question: 'Gdzie znaleźć dane do spłaty Smart Pożyczka?',
        answer:
          'Dane do spłaty są dostępne po zalogowaniu w Profilu Klienta, w sekcji Twoja pożyczka. Przed przelewem sprawdź numer rachunku, identyfikator i aktualną kwotę. Jeżeli wykonałeś przelew w weekend lub po sesji, zaksięgowanie może nastąpić w najbliższym dniu roboczym.',
      },
      {
        id: 'faq-smart-pozyczka-7',
        question: 'Czy można wcześniej spłacić Smart Pożyczka?',
        answer:
          'Tak. FAQ Smart Pożyczki potwierdza możliwość spłaty przed terminem. Dane do zapłaty sprawdzisz w profilu klienta. Zachowaj potwierdzenie przelewu do momentu, gdy status pożyczki zostanie zaktualizowany.',
      },
      {
        id: 'faq-smart-pozyczka-8',
        question: 'Na czym polega refinansowanie w Smart Pożyczka?',
        answer:
          'Refinansowanie polega na zawarciu nowej umowy z innym pożyczkodawcą, który spłaca dotychczasowe zobowiązanie. Jeśli oferta jest dostępna, pojawia się w Profilu Klienta w zakładce Twoja pożyczka. Przeczytaj nową umowę i policz całkowity koszt - refinansowanie może zwiększyć koszt zadłużenia.',
      },
      {
        id: 'faq-smart-pozyczka-9',
        question: 'Czy Smart Pożyczka sprawdza BIK?',
        answer:
          'FAQ wymienia m.in. KRD, KBIG, CRIF i ERIF oraz historię zobowiązań u pożyczkodawcy. Ostateczne zasady oceny i zakres sprawdzanych rejestrów zależą od podmiotu udzielającego pożyczki.',
      },
      {
        id: 'faq-smart-pozyczka-10',
        question: 'Co zrobić, gdy nie mogę spłacić Smart Pożyczka?',
        answer:
          'Skontaktuj się z biurem pod numerem 85 871 00 49 i sprawdź, czy w Profilu Klienta pojawiła się oferta refinansowania. Zapytaj o aktualne saldo i koszty po terminie. Nie zakładaj, że sama wiadomość do konsultanta wstrzymuje naliczanie kosztów.',
      },
    ],
    sources: [
      { label: 'Kontakt Smart Pożyczka', url: 'https://smartpozyczka.pl/kontakt/' },
      { label: 'Oficjalne FAQ', url: 'https://smartpozyczka.pl/pytania-i-odpowiedzi/?tab=wszystkie' },
      { label: 'Warunki i refinansowanie', url: 'https://smartpozyczka.pl/pytania-i-odpowiedzi/?tab=warunki-przyznania-pozyczki' },
    ],
  },
  {
    offerId: 'feniko',
    brand: 'Feniko',
    subtitle: 'Logowanie, kontakt, godziny, promocja 0%, spłata i monitoring należności',
    quickFacts:
      'Feniko Finanse sp. z o.o. udostępnia Panel Klienta, w którym znajdują się umowa, harmonogram i dane do spłaty. Obowiązującą kwotę i warunki dla konkretnego wniosku określają kalkulator, formularz informacyjny oraz umowa.',
    importantNote:
      'Dedykowana strona promocji "pierwsza pożyczka za darmo" wskazuje zakres do 3 000 zł, natomiast na wybranych podstronach Feniko pojawiają się limity do 5 000 zł na 61 dni. Wiążąca kwota zawsze znajduje się w formularzu umowy.',
    contact: {
      phone: '22 123 03 03',
      email: 'kontakt@feniko.pl',
      hours: 'Pn-Pt 7:30-20:00, sob. 9:00-13:00',
      collections: '32 661 43 03 (Dział Monitoringu Należności - tylko odbieranie połączeń)',
    },
    items: [
      {
        id: 'faq-feniko-1',
        question: 'Jak zalogować się do Feniko?',
        answer:
          'Wejdź na feniko.pl i przejdź do Panelu Klienta. W panelu znajdziesz dokumenty dotyczące zobowiązania, harmonogram, aktualną kwotę do spłaty oraz status wniosku. Używaj adresu wpisanego samodzielnie w przeglądarce.',
      },
      {
        id: 'faq-feniko-2',
        question: 'Jaki jest telefon do Feniko?',
        answer:
          'Oficjalna infolinia Feniko: 22 123 03 03. Adres e-mail: kontakt@feniko.pl. Konsultanci pracują poniedziałek-piątek 7:30-20:00 oraz w soboty 9:00-13:00.',
      },
      {
        id: 'faq-feniko-3',
        question: 'Jaki jest numer do windykacji lub monitoringu należności Feniko?',
        answer:
          'Feniko publikuje osobny numer Działu Monitoringu Należności: 32 661 43 03. W sprawach ogólnych użyj infolinii 22 123 03 03. Firma zaznacza, że podane numery są przeznaczone do odbierania połączeń - nie wykonuje z nich połączeń wychodzących.',
      },
      {
        id: 'faq-feniko-4',
        question: 'W jakich godzinach pracuje Feniko?',
        answer:
          'Według oficjalnej strony konsultanci są dostępni w dni powszednie 7:30-20:00 oraz w soboty 9:00-13:00. Strona ostrzega też, że kontakt telefoniczny poza tymi godzinami może być próbą podszywania się pod firmę.',
      },
      {
        id: 'faq-feniko-5',
        question: 'Ile wynosi darmowa pierwsza pożyczka w Feniko?',
        answer:
          'Dedykowana strona promocji i regulamin wskazują pierwszą pożyczkę do 3 000 zł bez kosztów, podczas gdy na części innych podstron Feniko pojawiają się kwoty do 5 000 zł na 61 dni. Przed złożeniem wniosku sprawdź suwak, formularz informacyjny oraz regulamin przypisany do Twojego wniosku.',
      },
      {
        id: 'faq-feniko-6',
        question: 'Jakie dokumenty i dochód są potrzebne w Feniko?',
        answer:
          'FAQ Feniko wskazuje na ważny dowód osobisty, dane z dokumentu, numer PESEL, własne konto bankowe oraz udokumentowany dochód. Firma wymienia m.in. umowę o pracę, zlecenie, dzieło, emeryturę i rentę. Ostateczna lista wymagań może zależeć od oceny wniosku.',
      },
      {
        id: 'faq-feniko-7',
        question: 'Gdzie znajdę umowę i numer rachunku do spłaty Feniko?',
        answer:
          'Oficjalne FAQ podaje, że umowa i harmonogram są w Panelu Klienta oraz na e-mailu użytym przy rejestracji. Numer rachunku do spłaty znajduje się w umowie i panelu. Nie korzystaj z rachunku przekazanego przez osobę dzwoniącą.',
      },
      {
        id: 'faq-feniko-8',
        question: 'Czy można przesunąć termin spłaty Feniko?',
        answer:
          'FAQ Feniko odpowiada, że nie ma możliwości przesunięcia terminu spłaty określonego w umowie. Jeśli przewidujesz problem, skontaktuj się z firmą przed terminem i poproś o przedstawienie dostępnych możliwości - sam kontakt nie zmienia daty płatności.',
      },
      {
        id: 'faq-feniko-9',
        question: 'Jak długo czeka się na decyzję i pieniądze z Feniko?',
        answer:
          'Feniko deklaruje możliwość otrzymania środków nawet w około 15 minut, ale wymaga to pozytywnej oceny zdolności kredytowej i sprawnej weryfikacji. Czas wpływu przelewu zależy również od banku.',
      },
      {
        id: 'faq-feniko-10',
        question: 'Co zrobić, gdy nie przychodzi kod lub link do logowania Feniko?',
        answer:
          'Sprawdź foldery Spam i Oferty oraz upewnij się, że wpisujesz ten sam e-mail, którego użyto do rejestracji. FAQ sugeruje ponowne wygenerowanie kodu lub reset hasła; jeśli nadal nie działa, zadzwoń na 22 123 03 03 w godzinach pracy.',
      },
    ],
    sources: [
      { label: 'Kontakt i monitoring należności', url: 'https://feniko.pl/kontakt' },
      { label: 'Oficjalne FAQ i logowanie', url: 'https://feniko.pl/faq' },
      { label: 'Pierwsza pożyczka 0%', url: 'https://feniko.pl/pierwsza-pozyczka-za-darmo' },
      { label: 'Pożyczka telefoniczna i opis promocji', url: 'https://feniko.pl/pozyczka-przez-telefon' },
      { label: 'Oferta chwilówki online', url: 'https://feniko.pl/pozyczka-chwilowka-online' },
    ],
  },
  {
    offerId: 'instafin',
    brand: 'InstaFin',
    subtitle: 'Promocja 1 100-5 000 zł, logowanie SMS, kontakt, spłata i reklamacje',
    quickFacts:
      'Aktualny regulamin promocji InstaFin (od 1.09.2026 r. do odwołania) obejmuje pierwszą pożyczkę od 1 100 do 5 000 zł na maksymalnie 30 dni. Promocja polega na rabacie 100% prowizji i odsetek, pod warunkiem terminowej spłaty.',
    importantNote:
      'Jeśli pierwsza pożyczka promocyjna zostanie spłacona po terminie, regulamin przewiduje anulowanie promocji i powrót prowizji oraz odsetek, a także możliwość naliczenia odsetek za opóźnienie.',
    contact: {
      phone: '+48 888 800 086 / +48 734 770 021',
      email: 'info@instafin.pl',
      hours: 'Pn-Pt 8:00-17:00',
      collections: '+48 880 457 508 (wsparcie przy spłacie i windykacja)',
    },
    items: [
      {
        id: 'faq-instafin-1',
        question: 'Jak zalogować się do InstaFin?',
        answer:
          'Na instafin.pl kliknij "Zaloguj się", wpisz numer telefonu i poczekaj na jednorazowe hasło SMS. Wpisz je w formularzu logowania. Firma wskazuje, że Profil Klienta pozwala sprawdzać aktualne saldo i dane do spłaty.',
      },
      {
        id: 'faq-instafin-2',
        question: 'Jaka jest darmowa promocja InstaFin?',
        answer:
          'Regulamin promocji obowiązujący od 1 września 2026 r. do odwołania obejmuje pierwszą pożyczkę w kwocie 1 100-5 000 zł na maksymalnie 30 dni. Promocja polega na rabacie 100% prowizji i odsetek, a warunkiem jest spłata najpóźniej w dniu wskazanym w umowie.',
      },
      {
        id: 'faq-instafin-3',
        question: 'Kto może wnioskować o pożyczkę w InstaFin?',
        answer:
          'FAQ firmy wskazuje wiek 20-75 lat, polskie obywatelstwo lub kartę stałego pobytu, aktywny rachunek bankowy, pełną zdolność do czynności prawnych i brak zaległości przekraczających 6 miesięcy. Wymagana jest pozytywna ocena zdolności kredytowej.',
      },
      {
        id: 'faq-instafin-4',
        question: 'Jaki jest telefon do InstaFin?',
        answer:
          'Obsługa klienta: +48 888 800 086 oraz +48 734 770 021. Wsparcie przy spłacie i windykacja: +48 880 457 508. Aktualne godziny podane na stronie kontaktowej to poniedziałek-piątek 8:00-17:00.',
      },
      {
        id: 'faq-instafin-5',
        question: 'Jaki jest e-mail do InstaFin?',
        answer:
          'Regulamin promocji wskazuje adres info@instafin.pl do reklamacji i kontaktu elektronicznego. Jeżeli otrzymasz wiadomość z innej domeny lub ktoś żąda kodów bankowych, zweryfikuj kontakt przez oficjalną stronę.',
      },
      {
        id: 'faq-instafin-6',
        question: 'Czy InstaFin sprawdza BIK i inne zobowiązania?',
        answer:
          'InstaFin informuje, że ocenia każdy wniosek indywidualnie. Negatywny wpis w BIK nie oznacza automatycznej odmowy, ale firma sprawdza zdolność kredytową i inne informacje. Samo posiadanie kredytu w innej instytucji nie musi automatycznie wykluczać wniosku.',
      },
      {
        id: 'faq-instafin-7',
        question: 'Jak szybko InstaFin wydaje decyzję i wypłaca pieniądze?',
        answer:
          'FAQ firmy opisuje decyzję w ciągu kilku minut i ekspresowy przelew po pozytywnej decyzji. Wypłata trafia na konto wykorzystane do weryfikacji. Czas może się wydłużyć, jeśli potrzebne są dodatkowe wyjaśnienia lub wystąpi problem z bankiem.',
      },
      {
        id: 'faq-instafin-8',
        question: 'Jak spłacić pożyczkę InstaFin?',
        answer:
          'Zaloguj się do Profilu Klienta i wybierz "Spłać pożyczkę", a następnie przejdź przez płatność w swoim banku. Możliwy jest także tradycyjny przelew, ale aktualny numer rachunku, tytuł i kwotę sprawdź bezpośrednio w profilu lub umowie.',
      },
      {
        id: 'faq-instafin-9',
        question: 'Co się stanie, jeśli spłacę InstaFin po terminie?',
        answer:
          'Regulamin przewiduje, że spóźniona spłata anuluje rabat promocyjny. Wtedy do spłaty wracają standardowe prowizja i odsetki, a pożyczkodawca może naliczyć także odsetki za opóźnienie. Przy problemie skontaktuj się z działem wsparcia przy spłacie przed terminem.',
      },
      {
        id: 'faq-instafin-10',
        question: 'Czy mogę odstąpić od umowy InstaFin?',
        answer:
          'FAQ firmy wskazuje prawo odstąpienia od umowy pożyczki w ciągu 14 dni od jej zawarcia. Złóż oświadczenie w sposób przewidziany w umowie i poproś o potwierdzenie przyjęcia. Samo odstąpienie nie oznacza, że można zatrzymać wypłacony kapitał - rozliczenie odbywa się zgodnie z przepisami i dokumentami.',
      },
    ],
    sources: [
      { label: 'Kontakt i wsparcie przy spłacie', url: 'https://instafin.pl/kontakt/' },
      { label: 'Oficjalne FAQ InstaFin', url: 'https://instafin.pl/pytania-i-odpowiedzi/' },
      {
        label: 'Regulamin promocji 0% (PDF)',
        url: 'https://instafin.pl/wp-content/uploads/2026/09/Regulamin-Promocji-Pierwsza-Pozyczka-Promocyjna-01.09.2026.pdf',
      },
    ],
  },
];

export const BRAND_FAQ_IDS = new Set(BRAND_FAQS.map((b) => b.offerId));
