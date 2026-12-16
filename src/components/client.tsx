"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type SVGProps } from "react";
import clsx from "clsx";
import Link from "next/link";
import { Menu, X, Phone, CalendarCheck, MapPin, ArrowUpRight, ArrowLeft, ArrowRight, Star, ShieldCheck } from "lucide-react";
import { nav, testimonials } from "@/data/content";
import { profile } from "@/data/profile";
import { site, links } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui";

/** One shared IntersectionObserver for every `.reveal` element. */
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Floating glass nav: dark material over the hero, light material over content. */
export function Header({ bookHref = "/#book" }: { bookHref?: string }) {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const onScroll = () => {
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 400;
      setLight(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4">
      <div
        className={clsx(
          "mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl pl-3 pr-2 shadow-[0_10px_30px_-18px_rgb(6_41_32/0.5)] transition-colors duration-500",
          light ? "glass text-ink" : "glass-dark text-white",
        )}
      >
        <Link href="/" className="press flex items-center gap-3 rounded-xl" aria-label={`${site.name}, home`}>
          <span className="grid size-10 place-items-center rounded-xl bg-mint-300 text-forest-950">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" strokeLinecap="round" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="display block text-[16px] font-semibold tracking-[-0.01em]">{site.name}</span>
            <span className={clsx("block text-[11px] font-semibold uppercase tracking-[0.12em]", light ? "text-forest-700" : "text-mint-300")}>
              Infectious Diseases
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[14.5px] font-medium">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={clsx(
                    "press block rounded-lg px-3.5 py-2 transition-colors",
                    light ? "text-muted hover:bg-mint-50 hover:text-ink" : "text-white/80 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={bookHref}
            className={clsx(
              "press hidden min-h-12 items-center gap-2 rounded-xl px-5 text-[15px] font-semibold sm:inline-flex",
              light ? "bg-forest-700 text-white hover:bg-forest-800" : "bg-mint-300 text-forest-950 hover:bg-mint-200",
            )}
          >
            Book appointment <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={clsx("press grid size-12 place-items-center rounded-xl xl:hidden", light ? "bg-mint-50" : "bg-white/10")}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile sheet: dims the page, slides down from the nav (same path in and out). */}
      <div
        className={clsx(
          "fixed inset-0 z-50 bg-forest-950/40 transition-opacity duration-300 xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-x-3 top-3 z-50 origin-top rounded-3xl bg-white p-3 text-ink shadow-2xl xl:hidden"
      >
        <div className="flex items-center justify-between pl-3">
          <span className="display text-[16px] font-semibold">{site.name}</span>
          <button type="button" onClick={() => setOpen(false)} className="press grid size-12 place-items-center rounded-xl bg-mint-50" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-2">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="press display block rounded-xl px-3 py-4 text-2xl font-semibold hover:bg-mint-50">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={bookHref}
          onClick={() => setOpen(false)}
          className="press mt-2 flex min-h-14 items-center justify-center rounded-2xl bg-forest-700 text-base font-semibold text-white"
        >
          Book appointment
        </a>
      </div>
    </header>
  );
}

export function MobileCtaBar({ bookHref = "/#book", whatsappHref = links.whatsapp }: { bookHref?: string; whatsappHref?: string }) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const target = document.getElementById("book");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const item = "press flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-[12px] font-semibold";
  return (
    <div
      className={clsx(
        "glass fixed inset-x-3 bottom-3 z-40 rounded-2xl p-1.5 shadow-[0_10px_30px_-12px_rgb(6_41_32/0.35)] transition-transform duration-500 ease-(--ease-spring) md:hidden",
        "mb-[env(safe-area-inset-bottom)]",
        hide && "translate-y-[150%]",
      )}
    >
      <div className="flex gap-1.5">
        <a href={links.tel} className={clsx(item, "text-ink")}>
          <Phone className="size-4.5" aria-hidden />
          Call
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={clsx(item, "text-ink")}>
          <WhatsAppIcon className="size-4.5 text-[#1da851]" />
          WhatsApp
        </a>
        <a href={bookHref} className={clsx(item, "bg-forest-700 text-white")}>
          <CalendarCheck className="size-4.5" aria-hidden />
          Book
        </a>
      </div>
    </div>
  );
}

/** Static-site form: composes a WhatsApp or email message, no backend required. */
export function AppointmentForm({ kind = "general" }: { kind?: "general" | "vaccination" }) {
  const vaccination = kind === "vaccination";
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    return [
      vaccination
        ? `Hello, I would like to book an adult vaccination consultation with ${site.name}.`
        : `Hello, I would like to book a consultation with ${site.name}.`,
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("age") ? `Patient age: ${d.get("age")}` : "",
      `Visit type: ${d.get("mode")}`,
      d.get("date") ? `Preferred date: ${d.get("date")}` : "",
      d.get("concern") ? `${vaccination ? "Vaccines / notes" : "Concern"}: ${d.get("concern")}` : "",
      d.get("reminders") ? "Please send me reminders for my next dose." : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function send(form: HTMLFormElement, via: "whatsapp" | "email") {
    if (!form.reportValidity()) {
      setError("Please fill in the highlighted fields.");
      return;
    }
    setError("");
    const msg = compose(form);
    if (via === "whatsapp") window.open(links.buildWhatsapp(msg), "_blank", "noopener");
    else
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(vaccination ? "Adult vaccination appointment" : "Appointment request")}&body=${encodeURIComponent(msg)}`;
  }

  const field =
    "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-[border-color,box-shadow,background-color] duration-200 focus:border-forest-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-forest-600/12";
  const label = "mb-1.5 block text-sm font-medium text-ink";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send(e.currentTarget, "whatsapp");
      }}
      className="grid gap-4 sm:grid-cols-2"
      noValidate
    >
      <div>
        <label htmlFor="f-name" className={label}>Full name</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>Phone number</label>
        <input id="f-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" pattern="[0-9+\s\-]{8,15}" className={field} />
      </div>
      <div>
        <label htmlFor="f-age" className={label}>Patient age <span className="font-normal text-muted">(optional)</span></label>
        <input id="f-age" name="age" inputMode="numeric" className={field} />
      </div>
      <div>
        <label htmlFor="f-date" className={label}>Preferred date <span className="font-normal text-muted">(optional)</span></label>
        <input id="f-date" name="date" type="date" className={field} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Visit type</legend>
        <div className="flex flex-wrap gap-2">
          {(vaccination ? ["Vaccination consultation", "Travel vaccines", "Family / group"] : ["OPD visit", "In-patient / ICU consult", "Video follow-up"]).map((m, i) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="mode" value={m} defaultChecked={i === 0} className="peer sr-only" />
              <span className="press inline-block rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium peer-checked:border-forest-700 peer-checked:bg-forest-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-forest-600">
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="f-concern" className={label}>{vaccination ? "Vaccines you're asking about" : "Concern"} <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="f-concern" name="concern" rows={3} className={field} placeholder={vaccination ? "e.g. flu and pneumonia vaccine for my father" : "e.g. fever for 3 weeks"} />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-forest-700" />
        <span>
          I have read the{" "}
          <a href="/privacy/" className="font-semibold text-forest-700 underline underline-offset-2">privacy notice</a> and agree that my details are used only to
          arrange this appointment. I can withdraw this consent at any time.
        </span>
      </label>
      {vaccination && (
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted sm:col-span-2">
          <input type="checkbox" name="reminders" value="yes" className="mt-0.5 size-5 shrink-0 accent-forest-700" />
          <span>Optional: remind me on WhatsApp when my next dose is due.</span>
        </label>
      )}
      {error && <p className="text-sm font-medium text-[#b4231f] sm:col-span-2" role="alert">{error}</p>}
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="press inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl bg-forest-700 px-6 text-[15px] font-semibold text-white hover:bg-forest-800">
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={(e) => {
            const form = e.currentTarget.form;
            if (form) send(form, "email");
          }}
          className="press inline-flex min-h-12 cursor-pointer items-center rounded-xl border border-ink/15 bg-white px-6 text-[15px] font-semibold hover:border-ink/35"
        >
          Send by email
        </button>
      </div>
    </form>
  );
}

const GoogleG = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden {...p}>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1 11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
  </svg>
);

/**
 * Reviews carousel. Native horizontal scroll with snap points, so touch and trackpad
 * get real momentum and edge rubber-banding; buttons move one card at a time.
 * No autoplay (so no pause control needed); position is announced politely.
 */
export function TestimonialCarousel() {
  const t = testimonials;
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ first: 1, last: 3, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth;
    const first = Math.round(el.scrollLeft / w) + 1;
    const perView = Math.max(1, Math.round(el.clientWidth / w));
    setState({
      first,
      last: Math.min(t.items.length, first + perView - 1),
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, [t.items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const w = (el.firstElementChild as HTMLElement).offsetWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="overflow-hidden rounded-[28px] border border-line bg-white lg:flex">
        {/* Rating summary */}
        <div className="relative flex shrink-0 flex-col items-center justify-center border-b border-line px-8 py-12 text-center lg:w-80 lg:border-b-0 lg:border-r">
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[13px] font-medium">
            <GoogleG className="size-4" /> Google reviews
          </span>
          <p className="display mt-6 text-[88px] font-medium leading-none tracking-[-0.05em]">{t.rating}</p>
          <div className="mt-4 flex gap-1 text-[#f2a516]" aria-label={`Rated ${t.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="size-5 fill-current" aria-hidden />
            ))}
          </div>
          <p className="mt-2 font-semibold">{t.reviewCount} reviews</p>
          <p className="mt-1 text-sm text-muted">On her Google Business Profile</p>
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-forest-700 px-5 text-sm font-semibold text-white hover:bg-forest-800"
          >
            Read all reviews <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>

        {/* Track */}
        <div className="relative min-w-0 flex-1">
          <ul
            ref={track}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Patient reviews"
            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-offset-[-4px] [&::-webkit-scrollbar]:hidden"
          >
            {t.items.map((item, i) => (
              <li
                key={item.name + item.role}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${t.items.length}`}
                className="relative flex min-h-[300px] w-[85%] shrink-0 snap-start flex-col p-7 sm:w-1/2 md:p-9 lg:w-[42%] [&:not(:first-child)]:border-l [&:not(:first-child)]:border-line"
              >
                <blockquote className="flex-1 text-[19px] leading-[1.4] tracking-[-0.01em] text-ink md:text-[22px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <div className="mt-8 flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-canvas text-sm font-semibold text-forest-700 ring-1 ring-line">
                    {item.name.replace(/[^A-Z]/g, "").slice(0, 2) || "P"}
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="text-muted">{item.role}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
          {/* Scroll-edge fade hints there is more to see */}
          <div
            className={clsx(
              "pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-white to-transparent transition-opacity duration-300",
              state.atEnd ? "opacity-0" : "opacity-100",
            )}
            aria-hidden
          />
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={state.atStart}
            aria-label="Previous review"
            className="press grid size-11 cursor-pointer place-items-center rounded-xl border border-line bg-white hover:border-ink/30 disabled:cursor-default disabled:opacity-40"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={state.atEnd}
            aria-label="Next review"
            className="press grid size-11 cursor-pointer place-items-center rounded-xl border border-line bg-white hover:border-ink/30 disabled:cursor-default disabled:opacity-40"
          >
            <ArrowRight className="size-5" aria-hidden />
          </button>
          <p className="ml-2 text-sm tabular-nums text-muted" aria-live="polite">
            {state.first === state.last ? state.first : `${state.first}–${state.last}`} of {t.items.length}
          </p>
        </div>
        <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-forest-700">
          <ShieldCheck className="size-4 shrink-0" aria-hidden /> Reviews are shared with the patient&apos;s consent.
        </p>
      </div>
    </div>
  );
}

/** Google Map that only loads after a click (keeps the page fast). */
export function MapEmbed() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-line bg-mint-50">
      {show ? (
        <iframe
          title={`Map: ${site.hospital}`}
          src={links.mapsEmbed}
          className="absolute inset-0 size-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button type="button" onClick={() => setShow(true)} className="press absolute inset-0 grid cursor-pointer place-items-center">
          <svg className="absolute inset-0 size-full text-mint-200" aria-hidden>
            <defs>
              <pattern id="grid2" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M28 0H0v28" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
          </svg>
          <span className="relative flex flex-col items-center gap-3 text-sm font-semibold">
            <span className="grid size-12 place-items-center rounded-2xl bg-forest-700 text-white shadow-lg">
              <MapPin className="size-5" aria-hidden />
            </span>
            Load map
          </span>
        </button>
      )}
    </div>
  );
}

/**
 * "Know your doctor" record: ARIA tabs (arrow keys move between tabs), one list per tab.
 * Tabs with no entries are hidden, so the section shrinks gracefully as the CV fills in.
 */
export function KnowTabs() {
  const tabs = profile.tabs.filter((t) => t.entries.length > 0);
  const [active, setActive] = useState(tabs[0]?.id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: ReactKeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="rounded-[28px] bg-white p-3 shadow-[var(--shadow-card)] md:p-4">
      <div role="tablist" aria-label="Dr. Neha's record" className="flex gap-1.5 overflow-x-auto rounded-2xl bg-canvas p-1.5 [scrollbar-width:none]">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={clsx(
              "press min-h-11 shrink-0 cursor-pointer rounded-xl px-4 text-sm font-semibold transition-colors duration-200 md:px-5",
              active === t.id ? "bg-forest-700 text-white" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id} className="px-3 pt-4 md:px-5">
          <ol>
            {t.entries.map((e, i) => (
              <li key={i} className="grid gap-1 border-b border-line py-5 last:border-0 sm:grid-cols-[120px_1fr] sm:gap-6">
                <span className="text-sm font-semibold tabular-nums text-forest-700">{e.year}</span>
                <span>
                  <span className="display block text-[19px] font-semibold leading-snug text-ink">
                    {e.href ? (
                      <a href={e.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{e.title}</a>
                    ) : (
                      e.title
                    )}
                  </span>
                  {e.meta && <span className="mt-1 block text-[15px] text-muted">{e.meta}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
