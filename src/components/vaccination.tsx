import type { ReactNode } from "react";
import { Check, Plus, ShieldCheck, Syringe, CalendarClock, ClipboardList, BellRing, AlertCircle } from "lucide-react";
import { Button, Container, Tag, H2, WhatsAppIcon } from "@/components/ui";
import { AppointmentForm } from "@/components/client";
import { site, links } from "@/data/site";
import { vax } from "@/data/vaccination";

/* Eyebrow in the site's "small line after" style (no icon tile). */
function VaxEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-mint-300">
      {children}
      <span className="h-px w-12 bg-mint-300/70" aria-hidden />
    </p>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
export function VaxHero() {
  const plan = [
    { v: "Influenza", d: "Every year, before winter", done: true },
    { v: "Pneumococcal", d: "One dose today", done: true },
    { v: "Shingles", d: "Dose 2 due in 2 months", done: false },
    { v: "Td booster", d: "Due in 2031", done: false },
  ];
  return (
    <section id="top" aria-labelledby="vax-title" className="relative overflow-hidden bg-forest-900 pt-28 text-white md:pt-32">
      <div className="pointer-events-none absolute -left-40 top-20 size-[520px] rounded-full bg-forest-600/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 -top-40 size-[480px] rounded-full bg-sky-600/20 blur-3xl" aria-hidden />
      <Container className="relative grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="pb-14 lg:col-span-7 lg:pb-20">
          <VaxEyebrow>{vax.hero.eyebrow}</VaxEyebrow>
          <h1 id="vax-title" className="mt-10">
            <span className="sr-only">Adult vaccination in {site.city} with {site.name}. </span>
            <span className="display block text-[clamp(2.5rem,5.6vw,4.4rem)] font-semibold leading-[1.04]">
              Vaccines aren&apos;t only <span className="text-mint-300">for children.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[56ch] leading-relaxed text-white/75 md:text-lg">{vax.hero.sub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#book" variant="mint" arrow>
              Book vaccination consult
            </Button>
            <Button href={links.vaccination} variant="ghost" external>
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[15px] text-white/85">
            {vax.hero.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-mint-300 text-forest-950">
                  <Check className="size-3" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Portrait in the mint arch + example plan card */}
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
          <div className="absolute inset-x-[6%] bottom-0 h-[82%] rounded-t-full bg-linear-to-b from-mint-300 via-forest-600 to-forest-700" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-doctor.webp"
            alt={`${site.name}, infectious diseases specialist`}
            width={697}
            height={1040}
            fetchPriority="high"
            className="relative z-10 mx-auto block h-auto w-[82%] drop-shadow-[0_30px_40px_rgb(6_41_32/0.45)]"
          />
          <figure className="glass absolute bottom-6 left-0 z-20 hidden w-[260px] rounded-2xl p-4 text-ink sm:block lg:-left-10">
            <figcaption className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-700">
              Example plan <CalendarClock className="size-4" aria-hidden />
            </figcaption>
            <ol className="mt-3 space-y-2.5">
              {plan.map((p) => (
                <li key={p.v} className="flex items-center gap-3">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full ${p.done ? "bg-forest-700 text-white" : "border border-dashed border-ink/30 text-transparent"}`}
                    aria-label={p.done ? "Given" : "Upcoming"}
                  >
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold">{p.v}</span>
                    <span className="block text-xs text-muted">{p.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Why adults ───────────────────────── */
export function VaxWhy() {
  return (
    <section aria-labelledby="why-title" className="py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-6">
          <Tag>Why it matters</Tag>
          <H2 id="why-title" className="mt-4">{vax.why.title}</H2>
          <p className="mt-6 leading-relaxed text-muted md:text-[17px]">{vax.why.text}</p>
        </div>
        <ul className="grid gap-4 lg:col-span-6">
          {vax.why.stats.map((s, i) => (
            <li
              key={s.value}
              className={`reveal flex items-center gap-6 rounded-[24px] p-6 ${i === 1 ? "bg-forest-700 text-white" : "bg-white"}`}
            >
              <span className={`display w-32 shrink-0 text-[clamp(2.25rem,4vw,3rem)] font-semibold leading-none ${i === 1 ? "text-mint-300" : "text-sky-600"}`}>
                {s.value}
              </span>
              <span className={`leading-snug ${i === 1 ? "text-white/85" : "text-ink"}`}>{s.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Who should come ───────────────────────── */
export function VaxWho() {
  return (
    <section aria-labelledby="who-title" className="bg-white py-16 md:py-24">
      <Container>
        <div className="reveal max-w-2xl">
          <Tag>Is this for me?</Tag>
          <H2 id="who-title" className="mt-4">{vax.who.title}</H2>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vax.who.items.map((w, i) => (
            <li key={w.t} className="lift reveal flex flex-col rounded-[24px] border border-line bg-canvas p-6">
              <span className="display grid size-10 place-items-center rounded-xl bg-mint-100 text-sm font-semibold text-forest-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-5 text-lg font-semibold leading-snug">{w.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.d}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Vaccines (table on desktop, cards on mobile) ───────────────────────── */
export function VaxList() {
  const cols = "md:grid md:grid-cols-[1.1fr_1.3fr_1.6fr_1fr] md:gap-6";
  return (
    <section id="vaccines" aria-labelledby="list-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Tag>Vaccines</Tag>
            <H2 id="list-title" className="mt-4">{vax.vaccines.title}</H2>
          </div>
          <p className="max-w-sm text-muted">{vax.vaccines.text}</p>
        </div>
        <div className="reveal mt-12 overflow-hidden rounded-[28px] bg-white shadow-[var(--shadow-card)]">
          <div className={`hidden bg-forest-900 px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-mint-200 ${cols}`} aria-hidden>
            <span>Vaccine</span>
            <span>Protects against</span>
            <span>Usually advised for</span>
            <span>Doses</span>
          </div>
          <ul>
            {vax.vaccines.items.map((v) => (
              <li key={v.name} className={`border-t border-line px-6 py-5 first:border-t-0 ${cols}`}>
                <span className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mint-50 text-forest-700">
                    <Syringe className="size-4" aria-hidden />
                  </span>
                  <span className="display font-semibold">{v.name}</span>
                </span>
                <span className="mt-2 block text-[15px] text-ink md:mt-0 md:self-center">
                  <span className="sr-only">Protects against: </span>
                  {v.protects}
                </span>
                <span className="mt-1 block text-[15px] text-muted md:mt-0 md:self-center">
                  <span className="font-semibold md:hidden">For: </span>
                  {v.for}
                </span>
                <span className="mt-1 block text-[15px] font-semibold text-sky-600 md:mt-0 md:self-center">
                  <span className="sr-only">Doses: </span>
                  {v.doses}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── How it works ───────────────────────── */
export function VaxSteps() {
  const icons = [ClipboardList, CalendarClock, Syringe, BellRing];
  return (
    <section aria-labelledby="steps-title" className="pb-16 md:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-forest-900 px-6 py-12 text-white md:px-12 md:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-sky-600/20 blur-3xl" aria-hidden />
          <div className="reveal relative">
            <Tag dark>How it works</Tag>
            <h2 id="steps-title" className="display mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold">
              One visit, a plan for years
            </h2>
          </div>
          <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vax.steps.map((s, i) => {
              const Icon = icons[i];
              return (
                <li key={s.t} className="glass-dark reveal rounded-[24px] p-6">
                  <span className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-mint-300 text-forest-950">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="display text-sm font-semibold text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <h3 className="display mt-6 text-xl font-semibold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{s.d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function VaxFaq() {
  return (
    <section id="faq" aria-labelledby="vfaq-title" className="pb-16 md:pb-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <Tag>Common doubts</Tag>
          <H2 id="vfaq-title" className="mt-4">Questions about adult vaccines</H2>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {vax.faqs.map((f) => (
            <details key={f.q} className="reveal group rounded-2xl bg-white px-6">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-semibold md:text-[17px]">
                {f.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-xl bg-mint-50 text-forest-700 transition-transform duration-300 group-open:bg-forest-700 group-open:text-white">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-[64ch] pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Book ───────────────────────── */
export function VaxBook() {
  return (
    <section id="book" aria-labelledby="vbook-title" className="pb-16 md:pb-24">
      <Container className="grid gap-5 lg:grid-cols-12">
        <div className="reveal rounded-[32px] bg-white p-6 md:p-10 lg:col-span-7">
          <Tag>Book</Tag>
          <H2 id="vbook-title" className="mt-4">Book a vaccination consultation</H2>
          <p className="mb-8 mt-3 text-muted">
            Bring any earlier vaccination records you have. If you don&apos;t have them, that&apos;s fine: we&apos;ll plan from what you remember.
          </p>
          <AppointmentForm kind="vaccination" />
        </div>
        <div className="reveal flex flex-col gap-5 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[32px] bg-forest-900 p-7 text-white md:p-9">
            <ShieldCheck className="pointer-events-none absolute -bottom-8 -right-6 size-48 text-white/[0.05]" strokeWidth={1} aria-hidden />
            <VaxEyebrow>{vax.brand}</VaxEyebrow>
            <p className="display mt-8 text-2xl font-semibold">{site.hospital}</p>
            <address className="mt-2 not-italic text-white/70">
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </address>
            <p className="mt-4 text-white/70">OPD: {site.opd}</p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Button href={links.vaccination} variant="mint" external>
                <WhatsAppIcon className="size-5" /> WhatsApp
              </Button>
              <Button href={links.tel} variant="ghost">
                Call {site.phoneDisplay}
              </Button>
            </div>
          </div>
          <p className="flex gap-3 rounded-2xl bg-mint-50 p-4 text-sm leading-relaxed text-muted">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
            {vax.disclaimer}
          </p>
        </div>
      </Container>
    </section>
  );
}
