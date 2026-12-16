"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Menu, X, Phone, CalendarCheck, MapPin, ArrowUpRight } from "lucide-react";
import { nav } from "@/data/content";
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
export function Header() {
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
        <a href="#top" className="press flex items-center gap-3 rounded-xl" aria-label={`${site.name}, home`}>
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
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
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
            href="#book"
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
            className={clsx("press grid size-12 place-items-center rounded-xl lg:hidden", light ? "bg-mint-50" : "bg-white/10")}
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
          "fixed inset-0 z-50 bg-forest-950/40 transition-opacity duration-300 lg:hidden",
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
        className="fixed inset-x-3 top-3 z-50 origin-top rounded-3xl bg-white p-3 text-ink shadow-2xl lg:hidden"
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
          href="#book"
          onClick={() => setOpen(false)}
          className="press mt-2 flex min-h-14 items-center justify-center rounded-2xl bg-forest-700 text-base font-semibold text-white"
        >
          Book appointment
        </a>
      </div>
    </header>
  );
}

export function MobileCtaBar() {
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
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={clsx(item, "text-ink")}>
          <WhatsAppIcon className="size-4.5 text-[#1da851]" />
          WhatsApp
        </a>
        <a href="#book" className={clsx(item, "bg-forest-700 text-white")}>
          <CalendarCheck className="size-4.5" aria-hidden />
          Book
        </a>
      </div>
    </div>
  );
}

/** Static-site form: composes a WhatsApp or email message, no backend required. */
export function AppointmentForm() {
  const [error, setError] = useState("");

  function compose(form: HTMLFormElement) {
    const d = new FormData(form);
    return [
      `Hello, I would like to book a consultation with ${site.name}.`,
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("age") ? `Patient age: ${d.get("age")}` : "",
      `Visit type: ${d.get("mode")}`,
      d.get("date") ? `Preferred date: ${d.get("date")}` : "",
      d.get("concern") ? `Concern: ${d.get("concern")}` : "",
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
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(msg)}`;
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
          {["OPD visit", "In-patient / ICU consult", "Video follow-up"].map((m, i) => (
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
        <label htmlFor="f-concern" className={label}>Concern <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="f-concern" name="concern" rows={3} className={field} placeholder="e.g. fever for 3 weeks" />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-forest-700" />
        <span>I agree to be contacted about my appointment. My details are used only for this request.</span>
      </label>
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
