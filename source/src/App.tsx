import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { BOOKING, FIRST_DAYS, FOOTER, HEADER, HERO, INCLUDED, PROGRAM } from "./content";
import { track } from "./analytics";
import { openSessions, settings } from "./config";
import { bookingBody, submitBooking } from "./crm";
import { cleanEmail, suggestEmail, takesMail } from "./email";
import { attribution } from "./tracking";
import { useTurnstile } from "./turnstile";
import adobeLogo from "./assets/adobe-logo.png";
import acrobatIcon from "./assets/apps/acrobat.png";
import expressIcon from "./assets/apps/express.png";
import illustratorIcon from "./assets/apps/illustrator.png";
import photoshopIcon from "./assets/apps/photoshop.png";
import premiereProIcon from "./assets/apps/premiere-pro.png";
import discordIcon from "./assets/community/discord.svg";
import whatsappIcon from "./assets/community/whatsapp.svg";
import student from "./assets/student.png";

/** Adobe's supplied app icons, by the app names in content.ts. */
const APP_ICONS: Record<string, string> = {
  Acrobat: acrobatIcon,
  Photoshop: photoshopIcon,
  "Premiere Pro": premiereProIcon,
  Express: expressIcon,
  Illustrator: illustratorIcon,
};

function scrollToBooking() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Eyebrow({ children, className = "text-brand" }: { children: ReactNode; className?: string }) {
  return <p className={`text-xs font-bold uppercase tracking-wider ${className}`}>{children}</p>;
}

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 text-muted">{lead}</p>}
    </div>
  );
}

/** Hidden while site-settings.json has no activateUrl. */
function ActivateButton({ children }: { children: ReactNode }) {
  if (!settings.activateUrl) return null;
  return (
    <a
      href={settings.activateUrl}
      onClick={() => track("activate_click", { college_ref: attribution().ref })}
      className="inline-flex items-center justify-center rounded-full bg-action px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-action-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {children}
    </a>
  );
}

function ActionButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-full bg-action px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-action-dark"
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
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
        <img src={settings.logo || adobeLogo} alt={HEADER.brand} className="h-5 w-auto sm:h-6" />
        <button
          type="button"
          onClick={scrollToBooking}
          className="rounded-full bg-action px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white transition hover:bg-action-dark sm:px-5 sm:py-2.5 sm:text-sm"
        >
          {HEADER.cta}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-10 md:py-14 print:grid-cols-2">
        <div>
          <Eyebrow className="text-white/85">{HERO.eyebrow}</Eyebrow>
          <h1 className="mt-3 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">{HERO.title}</h1>
          <p className="mt-5 text-lg">{HERO.lead}</p>
          <p className="mt-2 text-white/80">{HERO.note}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ActivateButton>{HERO.primary}</ActivateButton>
            <ActionButton onClick={scrollToBooking}>{HERO.secondary}</ActionButton>
          </div>
        </div>
        <img
          src={settings.heroImage || student}
          alt={settings.heroImageAlt}
          className="mx-auto w-full max-w-sm md:mr-0 md:max-w-[520px] print:mr-0"
        />
      </div>
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <div className="h-1.5 bg-brand" />
      <div className="flex flex-1 flex-col p-6">{children}</div>
    </article>
  );
}

/** Adobe's app icons: site-settings.json appIcons when set, else the
 *  bundled ones. The row shows once every app has one. */
const iconOf = (name: string) => settings.appIcons[name] || APP_ICONS[name];

function AppIcons({ apps, more }: { apps: string[]; more: string }) {
  if (!apps.every(iconOf)) return null;
  return (
    <ul className="mt-auto grid grid-cols-6 gap-1.5 pt-6 print:grid-cols-3 print:gap-y-3">
      {apps.map((name) => (
        <li key={name} className="flex flex-col items-center gap-1.5 text-center text-[11px] leading-tight text-ink">
          <img src={iconOf(name)} alt="" className="h-9 w-9" />
          {name}
        </li>
      ))}
      <li className="flex flex-col items-center gap-1.5 text-center text-[11px] leading-tight text-ink">
        <span className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink">
          <Plus size={20} aria-hidden />
        </span>
        {more}
      </li>
    </ul>
  );
}

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-muted">
      {points.map((p) => (
        <li key={p} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/** The Student engagement card's community links, each shown once its URL
 *  is set in site-settings.json. */
function Community() {
  const { community } = INCLUDED.engagement;
  const links = [
    { href: settings.discordUrl, icon: discordIcon, label: community.discord, event: "discord" },
    { href: settings.whatsappUrl, icon: whatsappIcon, label: community.whatsapp, event: "whatsapp" },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <div className="mt-auto pt-6">
      <h4 className="border-t border-line pt-5 text-sm font-bold text-ink">{community.title}</h4>
      <p className="mt-2 text-sm text-muted">{community.body}</p>
      <ul className="mt-4 flex gap-4">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              title={l.label}
              onClick={() => track("community_click", { platform: l.event, college_ref: attribution().ref })}
              className="block rounded-lg transition hover:opacity-80"
            >
              <img src={l.icon} alt="" className="h-9 w-9" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Included() {
  const { software, certification, engagement } = INCLUDED;
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionHead eyebrow={INCLUDED.eyebrow} title={INCLUDED.title} />
      <div className="mt-8 grid gap-5 md:grid-cols-3 print:grid-cols-3">
        <Card>
          <Eyebrow>{software.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{software.title}</h3>
          <Points points={software.points} />
          <AppIcons apps={software.apps} more={software.more} />
        </Card>
        <Card>
          <Eyebrow>{certification.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{certification.title}</h3>
          <p className="mt-3 text-sm text-muted">{certification.body}</p>
          <p className="mt-3 text-xs text-muted">{certification.footnote}</p>
          <div className="mt-auto pt-6">
            <ChipLink href={settings.coursesUrl}>{certification.link}</ChipLink>
          </div>
        </Card>
        <Card>
          <Eyebrow>{engagement.eyebrow}</Eyebrow>
          <h3 className="mt-2 text-lg font-bold text-ink">{engagement.title}</h3>
          <Points points={engagement.points} />
          <Community />
        </Card>
      </div>
    </section>
  );
}

/** A step's link from site-settings.json; while it is empty, the step shows
 *  its pending text instead, when it has one. */
function StepLink({ label, to, pending }: { label: string; to: "activateUrl" | "foundationCourseUrl" | "liveProjectsUrl"; pending?: string }) {
  const href = settings[to];
  if (!href) return pending ? <p className="mt-2 text-sm text-muted italic">{pending}</p> : null;
  return (
    <div className="mt-2">
      <ChipLink href={href}>{label}</ChipLink>
    </div>
  );
}

function Program() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionHead eyebrow={PROGRAM.eyebrow} title={PROGRAM.title} lead={PROGRAM.lead} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROGRAM.items.map((item) => (
          <Card key={item.when}>
            <Eyebrow>{item.when}</Eyebrow>
            <h3 className="mt-2 text-xl font-extrabold text-ink">{item.title}</h3>
            {item.steps.map((step) => (
              <div key={step.title} className="mt-4">
                <h4 className="font-bold text-ink">{step.title}</h4>
                {"body" in step && <p className="mt-1 text-sm text-muted">{step.body}</p>}
                {"link" in step && <StepLink {...step.link} />}
              </div>
            ))}
            <div className="mt-auto pt-6">
              <div className="min-h-[5.5rem] rounded-lg border border-line px-4 py-3">
                <p className="text-xs font-bold tracking-wider text-brand uppercase">{PROGRAM.unlocks}</p>
                <p className="mt-1 text-sm text-ink">{item.unlocks}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted italic">{PROGRAM.footnote}</p>
    </section>
  );
}

function StepAction({ kind, label }: { kind: "activate" | "book" | "courses"; label: string }) {
  if (kind === "book") {
    return (
      <button
        type="button"
        onClick={scrollToBooking}
        className="inline-flex items-center justify-center rounded-full bg-action px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-action-dark"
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
      className="inline-flex items-center justify-center rounded-full bg-action px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-action-dark"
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
        {FIRST_DAYS.steps.map((step) => (
          <li key={step.day} className="grid gap-2 border-b border-line py-7 md:grid-cols-[180px_1fr] md:gap-6 print:grid-cols-[140px_1fr]">
            <p className="text-2xl font-extrabold text-brand">{step.day}</p>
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
  "mt-1.5 w-full rounded-md border-2 border-ink/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-ink focus:ring-0";

type Status = "idle" | "sending" | "done" | "failed";

/** The CRM custom fields this form fills, by the input that carries each. */
const FIELD_KEYS = {
  college: "college",
  year: "year_of_study",
  session: "info_session",
} as const;

function text(data: FormData, name: string): string {
  return String(data.get(name) ?? "").trim();
}

function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [sessions, setSessions] = useState(settings.sessions);
  const [email, setEmail] = useState("");
  // The address a suggestion was offered for: sending it unchanged again
  // keeps it as typed.
  const [offeredFor, setOfferedFor] = useState("");
  const [noMail, setNoMail] = useState(false);
  const suggestion = offeredFor && offeredFor === cleanEmail(email) ? suggestEmail(offeredFor, settings.emailDomains) : null;
  // A session leaves the list when it starts, even on a page left open.
  useEffect(() => {
    const timer = setInterval(() => setSessions(openSessions(new Date())), 60000);
    return () => clearInterval(timer);
  }, []);
  const siteKey = settings.turnstileSiteKey || null;
  const captcha = useTurnstile(siteKey);
  const awaitingCheck = Boolean(siteKey) && !captcha.token;
  const available = Boolean(settings.crmFormUrl);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const address = cleanEmail(email);
    if (address !== offeredFor && suggestEmail(address, settings.emailDomains)) {
      setOfferedFor(address);
      return;
    }
    setStatus("sending");
    if (!(await takesMail(address))) {
      setNoMail(true);
      setStatus("idle");
      return;
    }
    const body = bookingBody(
      {
        full_name: text(data, "full_name"),
        email: address,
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
    let ok = false;
    try {
      ok = await submitBooking(body);
    } catch {
      ok = false;
    }
    setStatus(ok ? "done" : "failed");
    if (ok) track("booking", { college_ref: attribution().ref });
    // A token is spent by the request it went with; a booked form is gone, so
    // only a failed one needs a fresh check.
    else captcha.reset();
  }

  return (
    <section id="book" className="mt-14 scroll-mt-16 border-t-8 border-brand bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <Eyebrow className="text-white/80">{BOOKING.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{BOOKING.title}</h2>
        <p className="mt-4 text-lg text-white/85">{BOOKING.lead}</p>

        {status === "done" ? (
          <div role="status" className="mt-8 w-fit max-w-full rounded-xl bg-white p-6 text-lg font-bold text-ink">
            {BOOKING.confirmation}
          </div>
        ) : !available ? (
          <p role="alert" className="mt-8 text-lg font-bold text-white">
            {BOOKING.error}
          </p>
        ) : (
          <form onSubmit={submit} className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2 print:grid-cols-2">
            <div className="space-y-4">
              <label className="block text-sm font-bold">
                {BOOKING.fields.name}
                <input name="full_name" required maxLength={200} autoComplete="name" className={inputClass} />
              </label>
              <label className="block text-sm font-bold">
                {BOOKING.fields.email}
                <input
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setNoMail(false);
                }}
                onBlur={() => {
                  const address = cleanEmail(email);
                  if (suggestEmail(address, settings.emailDomains)) setOfferedFor(address);
                }}
                aria-describedby="email-check"
                className={inputClass}
              />
              </label>
              <div id="email-check" aria-live="polite">
                {suggestion && (
                  <p className="text-sm font-bold text-white">
                    {BOOKING.emailSuggestion(suggestion)}{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setEmail(suggestion);
                        setOfferedFor("");
                      }}
                      className="underline underline-offset-2"
                    >
                      {BOOKING.emailUseSuggestion}
                    </button>
                  </p>
                )}
                {noMail && <p className="text-sm font-bold text-white">{BOOKING.emailNoMail}</p>}
              </div>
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
            </div>
            <div className="space-y-4">
              <fieldset>
                <legend className="text-sm font-bold">{BOOKING.fields.session}</legend>
                <div className="mt-1.5 space-y-2">
                  {sessions.map((s) => (
                    <label
                      key={s}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-white/25 px-4 py-3.5 font-bold transition hover:border-white has-checked:border-brand has-checked:bg-brand"
                    >
                      <input type="radio" name={FIELD_KEYS.session} value={s} required className="h-4 w-4 accent-white" />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              {siteKey && <div ref={captcha.box} />}
              {status === "failed" && (
                <p role="alert" className="text-sm font-bold text-white">
                  {BOOKING.error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending" || awaitingCheck}
                className="rounded-full bg-white px-7 py-3 font-bold text-ink transition hover:bg-line disabled:bg-white/20 disabled:text-white/60"
              >
                {BOOKING.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default function App() {
  // A link ending in #book opens on the form: the browser looks for the
  // anchor before the page has rendered it, so scroll once it has.
  useEffect(() => {
    if (window.location.hash === "#book") scrollToBooking();
  }, []);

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
      <footer className="flex flex-col items-center gap-3 px-5 py-6 text-center text-sm text-ink">
        <img src={settings.logo || adobeLogo} alt={HEADER.brand} className="h-5 w-auto" />
        {FOOTER.copyright}
      </footer>
    </>
  );
}
