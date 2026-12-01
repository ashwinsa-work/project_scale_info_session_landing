import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Clapperboard, FileText, Image, PenTool, Plus, Zap } from "lucide-react";
import { BOOKING, FIRST_DAYS, HEADER, HERO, INCLUDED, PROGRAM } from "./content";
import { track } from "./analytics";
import { settings } from "./config";
import { bookingBody, submitBooking } from "./crm";
import { attribution } from "./tracking";
import { useTurnstile } from "./turnstile";

const ACCENTS = ["bg-violet", "bg-teal", "bg-amber", "bg-rose"];
const DAY_COLORS = ["text-violet", "text-teal", "text-rose", "text-brand"];

function scrollToBooking() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Eyebrow({ children, className = "text-brand" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xs font-bold uppercase tracking-wider ${className}`}>{children}</p>;
}

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
      <p className="mt-3 text-muted">{lead}</p>
    </div>
  );
}

/** Not shown until the build has the activation link. */
function ActivateButton({ children }: { children: ReactNode }) {
  if (!settings.activateUrl) return null;
  return (
    <a
      href={settings.activateUrl}
      onClick={() => track("activate_click", { college_ref: attribution().ref })}
      className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {children}
    </a>
  );
}

function OutlineButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-md border-2 border-ink px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-ink hover:text-white"
    >
      {children}
    </button>
  );
}

function ChipLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="inline-flex items-center gap-1 rounded-full bg-line px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-ink hover:text-white"
    >
      {children}
      <ArrowUpRight size={14} aria-hidden />
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:py-4">
        <p className="text-base font-bold whitespace-nowrap text-ink sm:text-lg">
          {HEADER.brand[0]} <span className="text-muted">·</span> {HEADER.brand[1]}
        </p>
        <button
          type="button"
          onClick={scrollToBooking}
          className="rounded-md border-2 border-ink px-3 py-1.5 text-xs font-bold whitespace-nowrap text-ink transition hover:bg-ink hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
        >
          {HEADER.cta}
        </button>
      </div>
    </header>
  );
}

function HeroArt() {
  return (
    <svg viewBox="0 0 320 260" className="mx-auto w-full max-w-[220px] md:max-w-sm" aria-hidden>
      <circle cx="125" cy="105" r="88" fill="#7a5cff" />
      <circle cx="210" cy="125" r="78" fill="#14a596" />
      <circle cx="268" cy="45" r="32" fill="#ff5c8a" />
      <rect x="150" y="150" width="150" height="100" rx="22" fill="#f2a124" />
      <path d="M210 108l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#fff" />
      <path d="M10 225l45-28 38 42 50-38 40 34" fill="none" stroke="#1c1d3a" strokeWidth="7" strokeLinejoin="round" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-16 md:grid-cols-[1.4fr_1fr] md:pt-16">
      <div>
        <Eyebrow>{HERO.eyebrow}</Eyebrow>
        <h1 className="mt-3 text-3xl leading-tight font-extrabold text-ink sm:text-5xl">{HERO.title}</h1>
        <p className="mt-5 text-lg text-ink">{HERO.lead}</p>
        <p className="mt-2 text-muted">{HERO.note}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ActivateButton>{HERO.primary}</ActivateButton>
          <OutlineButton onClick={scrollToBooking}>{HERO.secondary}</OutlineButton>
        </div>
      </div>
      <HeroArt />
    </section>
  );
}

function Card({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <div className={`h-1.5 ${accent}`} />
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </article>
  );
}

const APP_ICONS = [
  { Icon: FileText, bg: "bg-brand" },
  { Icon: Image, bg: "bg-violet" },
  { Icon: Clapperboard, bg: "bg-teal" },
  { Icon: Zap, bg: "bg-amber" },
  { Icon: PenTool, bg: "bg-rose" },
  { Icon: Plus, bg: "bg-white text-ink! border-2 border-ink" },
];

function Included() {
  const { software, certification, engagement } = INCLUDED;
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionHead eyebrow={INCLUDED.eyebrow} title={INCLUDED.title} lead={INCLUDED.lead} />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Card accent="bg-violet">
          <Eyebrow>{software.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{software.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {software.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                {p}
              </li>
            ))}
          </ul>
          <ul className="mt-auto grid grid-cols-6 gap-1.5 pt-6">
            {software.apps.map((name, i) => {
              const { Icon, bg } = APP_ICONS[i];
              return (
                <li key={name} className="flex flex-col items-center gap-1.5 text-center text-[11px] leading-tight text-ink">
                  <span className={`grid h-9 w-9 place-items-center rounded-lg text-white ${bg}`}>
                    <Icon size={20} aria-hidden />
                  </span>
                  {name}
                </li>
              );
            })}
          </ul>
        </Card>
        <Card accent="bg-teal">
          <Eyebrow>{certification.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{certification.title}</h3>
          <p className="mt-3 text-sm text-muted">{certification.body}</p>
          <p className="mt-3 text-xs text-muted">{certification.footnote}</p>
          <div className="mt-auto pt-6">
            <ChipLink href={settings.coursesUrl}>{certification.link}</ChipLink>
          </div>
        </Card>
        <Card accent="bg-rose">
          <Eyebrow>{engagement.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{engagement.title}</h3>
          <p className="mt-3 text-sm text-muted">{engagement.body}</p>
        </Card>
      </div>
    </section>
  );
}

function Program() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionHead eyebrow={PROGRAM.eyebrow} title={PROGRAM.title} lead={PROGRAM.lead} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROGRAM.items.map((item, i) => (
          <Card key={item.when} accent={ACCENTS[i]}>
            <Eyebrow>{item.when}</Eyebrow>
            <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.body}</p>
            {item.link && (
              <div className="mt-auto pt-4">
                <ChipLink href={settings[item.link.to]}>{item.link.label}</ChipLink>
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

function StepAction({ kind, label }: { kind: "activate" | "book" | "courses"; label: string }) {
  if (kind === "book") {
    return (
      <button
        type="button"
        onClick={scrollToBooking}
        className="rounded-full bg-line px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-ink hover:text-white"
      >
        {label}
      </button>
    );
  }
  if (kind === "activate") return <ActivateButton>{label}</ActivateButton>;
  return (
    <a
      href={settings.coursesUrl}
      target="_blank"
      rel="noopener"
      className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
    >
      {label}
    </a>
  );
}

function FirstDays() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionHead eyebrow={FIRST_DAYS.eyebrow} title={FIRST_DAYS.title} lead={FIRST_DAYS.lead} />
      <ol className="mt-8 border-t border-line">
        {FIRST_DAYS.steps.map((step, i) => (
          <li key={step.day} className="grid gap-2 border-b border-line py-7 md:grid-cols-[180px_1fr] md:gap-6">
            <p className={`text-2xl font-extrabold ${DAY_COLORS[i]}`}>{step.day}</p>
            <div className="max-w-2xl">
              <h3 className="text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1 text-muted">{step.body}</p>
              {step.action && (
                <div className="mt-4">
                  <StepAction kind={step.action.kind} label={step.action.label} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-md border border-white/20 bg-white px-3 py-2.5 text-ink outline-none focus:ring-2 focus:ring-amber";

type Status = "idle" | "sending" | "done" | "failed";

/** The CRM custom fields this form fills, by the input that carries each. */
const FIELD_KEYS = { college: "college", year: "year_of_study", session: "info_session" } as const;

function text(data: FormData, name: string): string {
  return String(data.get(name) ?? "").trim();
}

function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const siteKey = settings.turnstileSiteKey || null;
  const captcha = useTurnstile(siteKey);
  const awaitingCheck = Boolean(siteKey) && !captcha.token;
  const available = Boolean(settings.crmFormUrl);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    const body = bookingBody(
      {
        full_name: text(data, "full_name"),
        email: text(data, "email"),
        consent: data.get("consent") === "on",
        attributes: {
          [FIELD_KEYS.college]: text(data, FIELD_KEYS.college),
          [FIELD_KEYS.year]: text(data, FIELD_KEYS.year),
          [FIELD_KEYS.session]: text(data, FIELD_KEYS.session),
        },
        website: text(data, "website"),
        captcha: captcha.token,
      },
      attribution(),
      window.location.href,
    );
    try {
      const ok = await submitBooking(body);
      setStatus(ok ? "done" : "failed");
      if (ok) track("booking", { college_ref: attribution().ref });
    } catch {
      setStatus("failed");
    }
    // A token is spent by the request it went with.
    captcha.reset();
  }

  return (
    <section id="book" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <div className="grid gap-10 rounded-2xl bg-ink p-7 text-white md:grid-cols-2 md:p-10">
        <div>
          <Eyebrow className="text-rose">{BOOKING.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{BOOKING.title}</h2>
          <p className="mt-4 text-white/75">{BOOKING.lead}</p>
        </div>

        {status === "done" ? (
          <div role="status" className="self-center rounded-xl bg-white/10 p-6 text-lg font-bold">
            {BOOKING.confirmation}
          </div>
        ) : !available ? (
          <p role="alert" className="self-center text-lg font-bold text-rose">
            {BOOKING.error}
          </p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-sm font-bold">
              {BOOKING.fields.name}
              <input name="full_name" required maxLength={200} autoComplete="name" className={inputClass} />
            </label>
            <label className="block text-sm font-bold">
              {BOOKING.fields.email}
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
            </label>
            <label className="block text-sm font-bold">
              {BOOKING.fields.college}
              <input name={FIELD_KEYS.college} required maxLength={200} autoComplete="organization" className={inputClass} />
            </label>
            <label className="block text-sm font-bold">
              {BOOKING.fields.year}
              <select name={FIELD_KEYS.year} required defaultValue="" className={inputClass}>
                <option value="" disabled />
                {settings.years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="text-sm font-bold">{BOOKING.fields.session}</legend>
              <div className="mt-1.5 space-y-2">
                {settings.sessions.map((s) => (
                  <label
                    key={s}
                    className="flex cursor-pointer items-center gap-3 rounded-md border border-white/25 px-4 py-3 has-checked:border-amber has-checked:bg-white/10"
                  >
                    <input type="radio" name={FIELD_KEYS.session} value={s} required className="h-4 w-4 accent-amber" />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 accent-amber" />
              {BOOKING.consent}
            </label>
            {siteKey && <div ref={captcha.box} />}
            {status === "failed" && (
              <p role="alert" className="text-sm text-rose">
                {BOOKING.error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending" || awaitingCheck}
              className="rounded-md bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {BOOKING.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Included />
        <Program />
        <FirstDays />
        <Booking />
      </main>
    </>
  );
}
