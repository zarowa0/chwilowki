import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  accepted: boolean;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  topic: 'nieaktualne-dane',
  message: '',
  accepted: false,
};

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);

    if (!form.name.trim()) {
      setError('Podaj imię lub nazwę nadawcy.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Podaj poprawny adres e-mail.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Wiadomość powinna zawierać co najmniej 10 znaków.');
      return;
    }
    if (!form.accepted) {
      setError('Zaznacz potwierdzenie zapoznania się z informacją o przetwarzaniu danych.');
      return;
    }

    setError(null);
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <article className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={handleBack}
          title="Wróć na stronę główną zestawienia"
          className="text-xs font-bold text-cola hover:underline"
        >
          ← Powrót do zestawienia
        </a>

        <header className="mt-4 border-b border-ink pb-6">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Kontakt
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Szablon strony kontaktowej w sprawach redakcyjnych, zgłoszeń nieaktualnych danych
            w zestawieniu oraz uwag dotyczących działania witryny.
          </p>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Dane do ręcznej podmiany */}
          <aside className="border border-ink bg-paper p-6 lg:col-span-5 rounded-[2px]">
            <h2 className="font-display text-lg font-bold text-ink">
              Dane kontaktowe właściciela
            </h2>
            <p className="mt-1.5 text-xs font-medium text-fanta-dark">
              Pola do ręcznej podmiany w pliku{' '}
              <code className="font-mono">src/data/siteConfig.ts</code>.
            </p>

            <dl className="mt-5 space-y-4 border-t border-line pt-5 text-sm">
              <div>
                <dt className="text-xs font-bold text-ink-muted">Podmiot / właściciel</dt>
                <dd className="mt-0.5 text-ink">{SITE_CONFIG.owner.legalName}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-ink-muted">Adres korespondencyjny</dt>
                <dd className="mt-0.5 text-ink">
                  {SITE_CONFIG.owner.street}
                  <br />
                  {SITE_CONFIG.owner.city}, {SITE_CONFIG.owner.country}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-ink-muted">E-mail</dt>
                <dd className="mt-0.5 font-mono text-xs text-ink">{SITE_CONFIG.owner.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-ink-muted">Telefon</dt>
                <dd className="mt-0.5 text-ink">{SITE_CONFIG.owner.phone}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-ink-muted">Godziny kontaktu</dt>
                <dd className="mt-0.5 text-ink">{SITE_CONFIG.owner.contactHours}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-ink-muted">Dane rejestrowe</dt>
                <dd className="mt-0.5 text-xs text-ink-muted">
                  NIP: {SITE_CONFIG.owner.nip}
                  <br />
                  REGON/KRS: {SITE_CONFIG.owner.regon}
                </dd>
              </div>
            </dl>
          </aside>

          {/* Formularz szablonowy */}
          <div className="border border-line bg-white p-6 lg:col-span-7 rounded-[2px]">
            <h2 className="font-display text-lg font-bold text-ink">
              Formularz wiadomości (szablon)
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Formularz działa lokalnie jako szablon HTML/React - przed uruchomieniem produkcyjnym
              podłącz własny endpoint pocztowy lub usługę obsługi formularzy.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-4 border border-cola bg-[#fff5f5] px-4 py-3 text-sm text-cola-dark rounded-[2px]"
              >
                {error}
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="mt-4 border border-sprite bg-[#f3faf6] px-4 py-3 text-sm text-sprite-dark rounded-[2px]"
              >
                Walidacja przebiegła poprawnie. To jest szablon statyczny - wiadomość nie została
                wysłana na serwer (podłącz adres docelowy formularza lub wyślij e-mail ręcznie).
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-ink">
                    Imię lub nazwa
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Jan Kowalski"
                    className="mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-ink">
                    Adres e-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="jan@domena.pl"
                    className="mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-bold text-ink">
                  Temat zgłoszenia
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                  className="mt-1.5 h-10 w-full border border-line bg-white px-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
                >
                  <option value="nieaktualne-dane">Zgłoszenie nieaktualnych danych w rankingu</option>
                  <option value="pytanie-ogolne">Pytanie ogólne o działanie serwisu</option>
                  <option value="rodo">Sprawa związana z danymi osobowymi (RODO)</option>
                  <option value="wspolpraca">Współpraca / korekta wpisu</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-ink">
                  Treść wiadomości
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Opisz sprawę lub wskaż pozycję wymagającą aktualizacji..."
                  className="mt-1.5 w-full border border-line bg-white p-3 text-sm text-ink rounded-[2px] focus:border-ink focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-ink-muted select-none">
                <input
                  type="checkbox"
                  checked={form.accepted}
                  onChange={(e) => setForm((prev) => ({ ...prev, accepted: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 accent-cola rounded-[2px]"
                />
                <span>
                  Zapoznałem/am się z{' '}
                  <a
                    href="/polityka-prywatnosci"
                    title="Otwórz politykę prywatności i informacje RODO"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/polityka-prywatnosci');
                    }}
                    className="font-medium text-ink underline hover:text-cola"
                  >
                    Polityką prywatności
                  </a>{' '}
                  i rozumiem, że serwis nie udziela porad finansowych ani pożyczek.
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center bg-cola px-6 py-2.5 text-sm font-bold text-white rounded-[2px] hover:bg-cola-dark transition-colors"
              >
                Sprawdź i wyślij (szablon)
              </button>
            </form>
          </div>
        </div>
      </div>
    </article>
  );
}
