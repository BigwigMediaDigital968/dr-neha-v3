import {
  ArrowUpRight,
  Check,
  Clock,
  GraduationCap,
  Building2,
  Languages,
  BedDouble,
  MapPin,
  Mail,
  Phone,
  Plus,
  AlertCircle,
  Microscope,
  Mic,
  ShieldCheck,
  FileText,
  BadgeCheck,
} from "lucide-react";
import {
  Button,
  Container,
  Tag,
  H2,
  Photo,
  WhatsAppIcon,
  LinkedInIcon,
  InstagramIcon,
  YouTubeIcon,
  FacebookIcon,
} from "@/components/ui";
import { AppointmentForm, KnowTabs, MapEmbed, TestimonialCarousel } from "@/components/client";
import { profile } from "@/data/profile";
import { site, links } from "@/data/site";
import * as c from "@/data/content";

/* ───────────────────────── Hero ───────────────────────── */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-forest-900 pt-28 text-white md:pt-32">
      {/* soft light fields, no neon */}
      <div className="pointer-events-none absolute -left-40 top-20 size-[520px] rounded-full bg-forest-600/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 -top-40 size-[480px] rounded-full bg-sky-600/20 blur-3xl" aria-hidden />
      <svg className="pointer-events-none absolute inset-0 size-full text-white/[0.035]" aria-hidden>
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pb-16">
          <p className="flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-mint-300">
            Infectious Diseases Specialist · {site.city}
            <span className="h-px w-12 bg-mint-300/70" aria-hidden />
          </p>
          <h1 id="hero-title" className="mt-6">
            <span className="sr-only">{site.name}, Infectious Diseases Specialist in {site.city}. </span>
            <span className="display block text-[clamp(2.6rem,5.6vw,4.6rem)] font-semibold">
              Infection care that stays <span className="text-mint-300">one step ahead.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-white/75 md:text-lg">{c.hero.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#book" variant="mint" arrow>
              Book appointment
            </Button>
            <Button href={links.whatsapp} variant="ghost" external>
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </Button>
          </div>

          <ul className="mt-12 grid max-w-xl grid-cols-1 gap-3 border-t border-white/10 pt-8 sm:grid-cols-3">
            {c.hero.chips.map((chip) => (
              <li key={chip} className="flex items-start gap-2.5 text-sm text-white/80">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-300 text-forest-950">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] self-end lg:col-span-6">
          {/* Arch backdrop the cut-out portrait stands in */}
          <div
            className="absolute inset-x-[6%] bottom-0 h-[82%] rounded-t-full bg-linear-to-b from-mint-300 via-forest-600 to-forest-700"
            aria-hidden
          />
          <div className="absolute inset-x-[6%] bottom-0 h-[82%] rounded-t-full ring-1 ring-white/25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden />
          <div className="absolute inset-x-[1%] bottom-0 h-[88%] rounded-t-full border border-dashed border-white/15" aria-hidden />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-doctor.webp"
            alt={`${site.name}, infectious diseases specialist`}
            width={697}
            height={1040}
            fetchPriority="high"
            className="relative z-10 mx-auto block h-auto w-[86%] drop-shadow-[0_30px_40px_rgb(6_41_32/0.45)]"
          />

          {/* circle inset, as in the reference */}
          <Photo
            src="/images/infection-banner.jpg"
            alt=""
            className="absolute left-0 top-[34%] z-20 hidden size-24 rounded-full border-4 border-forest-900 sm:block md:size-28"
            imgClassName="object-[20%_50%]"
          />
          <div className="glass-dark absolute -right-2 top-[52%] z-20 hidden max-w-[200px] rounded-2xl p-4 sm:block lg:-right-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mint-300">Her approach</p>
            <p className="display mt-1.5 text-lg font-semibold leading-snug">Anticipate. Apprehend. Treat.</p>
          </div>
          <div className="glass absolute bottom-8 left-0 z-20 flex items-center gap-3 rounded-2xl p-3 pr-5 text-ink sm:-left-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest-700 text-white">
              <Building2 className="size-5" aria-hidden />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">{site.role}</span>
              <span className="text-muted">{site.hospitalShort}</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Trust strip ───────────────────────── */
export function TrustStrip() {
  const items = [
    { icon: GraduationCap, t: "AIIMS, New Delhi", d: "MD & DM training" },
    { icon: Building2, t: "Fortis Memorial Research Institute", d: "Gurugram" },
    { icon: BedDouble, t: "OPD, ward & ICU", d: "Consultations" },
    { icon: Languages, t: "English & हिन्दी", d: "Both languages" },
  ];
  return (
    <section aria-label="Training and practice" className="border-b border-line bg-white">
      <Container className="py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted">Trained and practising at</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-3 lg:justify-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-50 text-forest-700">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold">{t}</span>
                <span className="text-sm text-muted">{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── Bento: Infection, decoded ───────────────────────── */
export function Bento() {
  return (
    <section aria-labelledby="bento-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Tag>Why an ID specialist</Tag>
            <H2 id="bento-title" className="mt-4 max-w-2xl">
              Infections are India&apos;s most common illness. They deserve a specialist.
            </H2>
          </div>
          <p className="max-w-sm text-muted">
            Care is often split across specialities, and antibiotics are started before the cause is known. An ID specialist brings it together.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <Photo
            src="/images/infection-banner.jpg"
            alt=""
            className="reveal lift min-h-[380px] rounded-[28px] lg:col-span-7 lg:row-span-2"
            imgClassName="-scale-x-100"
          >
            <div className="absolute inset-0 bg-linear-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-10">
              <Tag dark>Prolonged fever</Tag>
              <p className="display mt-4 max-w-lg text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight">
                A fever that lasts more than 2–3 weeks isn&apos;t &ldquo;just a fever&rdquo;.
              </p>
              <a href="#when" className="press mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white/12 px-5 text-[15px] font-semibold backdrop-blur hover:bg-white/20">
                See when to consult <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </Photo>

          <div className="reveal lift relative flex min-h-[220px] overflow-hidden rounded-[28px] bg-white lg:col-span-5">
            <div className="flex flex-1 flex-col justify-between p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-mint-50 text-forest-700">
                <Microscope className="size-5" aria-hidden />
              </span>
              <div>
                <p className="display text-2xl font-semibold leading-tight">Find the cause first.</p>
                <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-muted">Only the tests that are needed, then the right treatment.</p>
              </div>
            </div>
            <Photo src="/images/microscope.jpg" alt="" className="hidden w-[44%] sm:block" />
          </div>

          <div className="reveal lift relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-sky-600 to-forest-700 p-7 text-white lg:col-span-5">
            <div className="flex items-start justify-between">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">Antibiotics</span>
              <ArrowUpRight className="size-5 text-white/70" aria-hidden />
            </div>
            <div>
              <p className="display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight">
                The right antibiotic, the right dose, the right duration.
              </p>
              <p className="mt-2 text-sm text-white/80">And sometimes, no antibiotic at all.</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── When to consult ───────────────────────── */
export function WhenToConsult() {
  return (
    <section id="when" aria-labelledby="when-title" className="pb-16 md:pb-24">
      <Container>
        <div className="grid gap-10 rounded-[32px] bg-white p-6 md:p-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <Tag>Is it time?</Tag>
            <H2 id="when-title" className="mt-4">{c.when.title}</H2>
            <p className="mt-5 leading-relaxed text-muted">{c.when.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#book" arrow>Book appointment</Button>
            </div>
            <p className="mt-5 text-sm font-medium text-forest-700">{c.when.note}</p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
            {c.when.items.map((item) => (
              <li key={item} className="reveal flex gap-3.5 rounded-2xl bg-canvas p-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-forest-700 text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                <span className="text-[15px] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Expertise (numbered, like "departments") ───────────────────────── */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="exp-title" className="pb-16 md:pb-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Tag>Areas of focus</Tag>
            <H2 id="exp-title" className="mt-4">What I treat</H2>
          </div>
          <p className="max-w-md text-muted">Every kind of infection, in every kind of patient. These are the areas I see most.</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.expertise.map(({ icon: Icon, title, text, id }, i) => (
            <li
              key={id}
              id={id}
              className={`reveal lift group relative flex flex-col rounded-[24px] p-7 ${
                i === 0 ? "bg-linear-to-br from-mint-100 via-mint-50 to-sky-100" : "bg-white"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="display text-sm font-semibold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-12 place-items-center rounded-full bg-white text-forest-700 shadow-[0_4px_14px_-6px_rgb(11_42_36/0.25)] transition-colors duration-300 group-hover:bg-forest-700 group-hover:text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className="display mt-8 text-[22px] font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="reveal mt-6 text-center text-[15px] leading-relaxed text-muted">{c.alsoTreat}</p>
      </Container>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative pb-10 pr-10">
            <Photo
              src={site.portraitAbout ?? "/images/about-care.jpg"}
              alt="Hands held in care"
              className="aspect-[5/4] rounded-[32px]"
            />
            <Photo
              src="/images/bedside-consult.jpg"
              alt="A doctor with a patient at the bedside"
              className="absolute bottom-0 right-0 aspect-square w-[42%] rounded-[24px] border-[6px] border-white shadow-[var(--shadow-card)]"
            />
          </div>
          <div className="reveal">
            <Tag>{c.about.eyebrow}</Tag>
            <H2 id="about-title" className="mt-4">{c.about.title}</H2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted">
              {c.about.paras.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-8 rounded-2xl bg-mint-50 p-5">
              <p className="display text-xl font-semibold leading-snug text-forest-800">&ldquo;{c.about.quote}&rdquo;</p>
            </blockquote>
          </div>
        </div>

      </Container>
    </section>
  );
}

/* ───────────────────────── Adult vaccination promo (links to its own landing page) ───────────────────────── */
export function VaxPromo() {
  const chips = ["Flu", "Pneumonia", "Shingles", "Hepatitis B", "HPV", "Tdap", "Travel"];
  return (
    <section aria-labelledby="vaxp-title" className="pb-16 md:pb-24">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[32px] bg-linear-to-br from-forest-800 via-forest-900 to-forest-950 text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-sky-600/25 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 size-[360px] rounded-full bg-mint-300/15 blur-3xl" aria-hidden />
          <ShieldCheck className="pointer-events-none absolute -bottom-10 right-6 size-64 text-white/[0.05]" strokeWidth={1} aria-hidden />
          <div className="relative grid items-center gap-10 px-6 py-12 md:px-12 md:py-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Tag dark>Adult Vaccination Programme</Tag>
              <h2 id="vaxp-title" className="display mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-semibold">
                Vaccines aren&apos;t only <span className="text-mint-300">for children.</span>
              </h2>
              <p className="mt-5 max-w-[54ch] leading-relaxed text-white/75 md:text-[17px]">
                A personal vaccination plan for adults, based on your age, health, work and travel. Especially useful if you are over 50, have diabetes or a chronic illness, have low immunity, or are planning a pregnancy or travel.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/adult-vaccination/" variant="mint" arrow>
                  Explore the programme
                </Button>
                <Button href={links.vaccination} variant="ghost" external>
                  <WhatsAppIcon className="size-5" /> Ask on WhatsApp
                </Button>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end" aria-label="Vaccines covered">
              {chips.map((ch) => (
                <li key={ch} className="glass-dark rounded-xl px-4 py-2.5 text-[15px] font-medium">
                  {ch}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Know your doctor (academics, CV, awards, publications) ───────────────────────── */
export function KnowDoctor() {
  const cvHref = profile.cvUrl ?? `${links.mail}?subject=${encodeURIComponent("Request for CV")}`;
  return (
    <section id="know" aria-labelledby="know-title" className="py-16 md:py-24">
      <Container className="grid items-start gap-5 lg:grid-cols-12">
        <aside className="reveal overflow-hidden rounded-[32px] bg-forest-900 text-white lg:sticky lg:top-24 lg:col-span-4">
          <div className="relative h-64 overflow-hidden">
            <div className="absolute inset-x-[16%] bottom-0 h-[80%] rounded-t-full bg-linear-to-b from-mint-300 via-forest-600 to-forest-700" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-doctor.webp"
              alt=""
              width={697}
              height={1040}
              loading="lazy"
              className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom"
            />
          </div>
          <div className="p-7">
            <p className="display text-2xl font-semibold">{site.name}</p>
            <p className="mt-1 text-sm text-white/70">{site.role}, {site.hospitalShort}</p>
            <ul className="mt-6 grid grid-cols-3 gap-2">
              {profile.highlights.map((h) => (
                <li key={h.value} className="rounded-xl bg-white/[0.07] p-3">
                  <span className="display block text-xl font-semibold text-mint-300">{h.value}</span>
                  <span className="mt-1 block text-[11px] leading-snug text-white/65">{h.label}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt><BadgeCheck className="mt-0.5 size-4 text-mint-300" aria-label="Registration" /></dt>
                <dd className="text-white/80">{profile.registration}</dd>
              </div>
              <div className="flex gap-3">
                <dt><Languages className="mt-0.5 size-4 text-mint-300" aria-label="Languages" /></dt>
                <dd className="text-white/80">{profile.languages}</dd>
              </div>
            </dl>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-mint-300">Memberships</p>
            <ul className="mt-2 space-y-1.5 text-sm text-white/80">
              {profile.memberships.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button href={cvHref} variant="mint" external={!!profile.cvUrl}>
                <FileText className="size-4" aria-hidden /> {profile.cvUrl ? "Download CV" : "Request CV"}
              </Button>
              <Button href={site.social.linkedin} variant="ghost" external>
                <LinkedInIcon className="size-4" /> LinkedIn
              </Button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-8 lg:pl-6">
          <div className="reveal">
            <Tag>{profile.eyebrow}</Tag>
            <H2 id="know-title" className="mt-4">{profile.title}</H2>
            <p className="mt-5 max-w-[60ch] leading-relaxed text-muted md:text-[17px]">{profile.intro}</p>
          </div>
          <div className="reveal mt-10">
            <KnowTabs />
          </div>
          <div className="reveal mt-5 rounded-[28px] bg-linear-to-br from-mint-100 via-mint-50 to-sky-100 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest-700">Academic interests</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((it) => (
                <li key={it} className="rounded-full bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-ink ring-1 ring-forest-700/10">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */
export function Process() {
  return (
    <section aria-labelledby="proc-title" className="py-16 md:py-24">
      <Container>
        <div className="reveal text-center">
          <Tag>Your first visit</Tag>
          <H2 id="proc-title" className="mx-auto mt-4 max-w-xl">What to expect, step by step</H2>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.process.map((s, i) => (
            <li key={s.t} className="reveal lift relative rounded-[24px] bg-white p-7">
              <span className="display grid size-12 place-items-center rounded-full bg-mint-100 text-lg font-semibold text-forest-700">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ───────────────────────── Refer ───────────────────────── */
export function Refer() {
  return (
    <section id="refer" aria-labelledby="refer-title" className="pb-16 md:pb-24">
      <Container>
        <div className="relative grid overflow-hidden rounded-[32px] bg-forest-900 text-white lg:grid-cols-2">
          <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-forest-600/30 blur-3xl" aria-hidden />
          <div className="reveal relative p-7 md:p-12">
            <Tag dark>{c.refer.eyebrow}</Tag>
            <h2 id="refer-title" className="display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold">{c.refer.title}</h2>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-white/75">{c.refer.text}</p>
            <ol className="mt-8 space-y-3">
              {c.refer.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint-300 text-sm font-semibold text-forest-950">{i + 1}</span>
                  <span className="text-[15px] text-white/85">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={links.referral} variant="mint" external arrow>Refer on WhatsApp</Button>
              <Button href={`${links.mail}?subject=${encodeURIComponent("Patient referral")}`} variant="ghost">
                <Mail className="size-4" aria-hidden /> Email a referral
              </Button>
            </div>
          </div>
          <Photo src="/images/referral-team.jpg" alt="" className="min-h-[300px] lg:min-h-full" />
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Academics + reviews ───────────────────────── */
export function Academics() {
  return (
    <section aria-labelledby="acad-title" className="pb-16 md:pb-24">
      <Container>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="reveal rounded-[28px] bg-white p-7 md:p-10 lg:col-span-5">
            <Tag>Academic work</Tag>
            <h2 id="acad-title" className="display mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold">{c.academics.title}</h2>
            <p className="mt-4 leading-relaxed text-muted">{c.academics.text}</p>
            <ul className="mt-6 space-y-2.5">
              {c.academics.items.map((it) => (
                <li key={it} className="flex gap-3 text-[15px]">
                  <Check className="mt-0.5 size-5 shrink-0 text-forest-700" aria-hidden /> {it}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button href={site.social.linkedin} variant="outline" external>
                <LinkedInIcon className="size-4 text-[#0a66c2]" /> Follow on LinkedIn
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-3">
            {c.academics.stats.map((s, i) => (
              <div
                key={s.tag}
                className={`reveal flex min-h-56 flex-col justify-between rounded-[28px] p-6 ${
                  i === 1 ? "bg-forest-700 text-white" : "bg-white"
                }`}
              >
                <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${i === 1 ? "bg-white/15" : "bg-mint-50 text-forest-700"}`}>
                  {s.tag}
                </span>
                <span>
                  <span className={`display block text-[clamp(2.2rem,3.6vw,3rem)] font-semibold leading-none ${i === 1 ? "" : "text-sky-600"}`}>
                    {s.value}
                  </span>
                  <span className={`mt-3 block text-sm ${i === 1 ? "text-white/80" : "text-muted"}`}>{s.label}</span>
                </span>
              </div>
            ))}
            {/* Speaking & media invitation: academic visibility, podcasts, outbreak commentary (MOM Q16, Q21) */}
            <div className="reveal relative overflow-hidden rounded-[28px] bg-linear-to-br from-mint-100 via-mint-50 to-sky-100 p-6 sm:col-span-3 md:p-8">
              <Mic
                className="pointer-events-none absolute -bottom-6 -right-4 size-40 rotate-12 text-forest-700/[0.07]"
                strokeWidth={1.25}
                aria-hidden
              />
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest-700">
                    <Mic className="size-4" aria-hidden /> Talks · Podcasts · Media
                  </p>
                  <p className="display mt-3 text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-tight">
                    Invite Dr. Neha to speak on infections
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Speaking topics">
                    {["Antimicrobial resistance", "Sepsis", "Prolonged fever (PUO)", "TB & HIV", "Low-immunity infections", "Outbreak updates"].map(
                      (topic) => (
                        <li key={topic} className="rounded-full bg-white/80 px-3 py-1.5 text-[13px] font-medium text-ink ring-1 ring-forest-700/10">
                          {topic}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <Button
                  href={`${links.mail}?subject=${encodeURIComponent("Speaking / media invitation")}`}
                  className="shrink-0"
                  arrow
                >
                  Invite to speak
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Testimonials (carousel; consented, experience only) ───────────────────────── */
export function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="rev-title" className="pb-16 md:pb-24">
      <Container>
        <div className="reveal mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Tag>Patient experiences</Tag>
            <H2 id="rev-title" className="mt-4">What patients and families say</H2>
          </div>
          <p className="max-w-sm text-muted">In their own words, about what the care felt like.</p>
        </div>
        <div className="reveal">
          <TestimonialCarousel />
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Health tips ───────────────────────── */
export function Tips() {
  return (
    <section aria-labelledby="tips-title" className="bg-white py-16 md:py-24">
      <Container>
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Tag>Health tips</Tag>
            <H2 id="tips-title" className="mt-4">{c.tips.title}</H2>
            <p className="mt-4 max-w-xl text-muted">{c.tips.text}</p>
          </div>
          <div className="flex gap-2">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="press grid size-12 place-items-center rounded-xl border border-line hover:border-ink/30">
              <InstagramIcon className="size-5" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="press grid size-12 place-items-center rounded-xl border border-line hover:border-ink/30">
              <YouTubeIcon className="size-5" />
            </a>
          </div>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {c.tips.items.map((t) => (
            <li key={t.title} className="reveal group">
              <Photo src={t.img} alt="" className="aspect-[4/3] rounded-[24px]" imgClassName="transition-transform duration-700 ease-(--ease-spring) group-hover:scale-[1.04]">
                <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-forest-700">{t.tag}</span>
              </Photo>
              <h3 className="display mt-5 text-xl font-semibold leading-snug">{t.title}</h3>
              <p className="mt-2 flex items-center justify-between text-sm text-muted">
                <span>{t.lang}</span>
                <span className="font-medium text-forest-700">Video coming soon</span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 md:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <Tag>FAQs</Tag>
          <H2 id="faq-title" className="mt-4">Questions patients often ask</H2>
          <p className="mt-5 text-muted">
            Have a different question?{" "}
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline underline-offset-4">
              Message on WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="space-y-3 lg:col-span-8">
          {c.faqs.map((f) => (
            <details key={f.q} className="reveal group rounded-2xl bg-white px-6 open:shadow-[var(--shadow-card)]">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[16.5px] font-semibold">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint-50 text-forest-700 transition-transform duration-300 ease-(--ease-spring) group-open:rotate-45 group-open:bg-forest-700 group-open:text-white">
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
export function Book() {
  return (
    <section id="book" aria-labelledby="book-title" className="pb-16 md:pb-24">
      <Container className="grid gap-5 lg:grid-cols-12">
        <div className="reveal rounded-[32px] bg-white p-6 md:p-10 lg:col-span-7">
          <Tag>Appointments</Tag>
          <H2 id="book-title" className="mt-4">Book a consultation</H2>
          <p className="mb-8 mt-3 text-muted">
            Share a few details and we&apos;ll confirm your slot. Please don&apos;t include sensitive medical details here.
          </p>
          <AppointmentForm />
        </div>
        <div className="reveal flex flex-col gap-5 lg:col-span-5">
          <div className="overflow-hidden rounded-[32px] bg-forest-900 text-white">
            <Photo src="/images/hospital.jpg" alt="Hospital reception area" className="aspect-21/9">
              <div className="absolute inset-0 bg-linear-to-t from-forest-900 to-transparent" />
            </Photo>
            <div className="p-7 pt-1 md:p-9 md:pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mint-300">Consults at</p>
              <p className="display mt-2 text-2xl font-semibold">{site.hospital}</p>
              <address className="mt-2 not-italic text-white/70">
                {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
              </address>
              <dl className="mt-6 space-y-3 text-[15px]">
                <div className="flex gap-3"><dt><Clock className="mt-0.5 size-4 text-mint-300" aria-label="OPD hours" /></dt><dd>{site.opd}</dd></div>
                <div className="flex gap-3"><dt><Phone className="mt-0.5 size-4 text-mint-300" aria-label="Phone" /></dt><dd><a href={links.tel} className="hover:underline">{site.phoneDisplay}</a></dd></div>
                <div className="flex gap-3"><dt><Mail className="mt-0.5 size-4 text-mint-300" aria-label="Email" /></dt><dd><a href={links.mail} className="hover:underline">{site.email}</a></dd></div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={links.whatsapp} variant="mint" external><WhatsAppIcon className="size-5" /> WhatsApp</Button>
                <Button href={links.maps} variant="ghost" external><MapPin className="size-4" aria-hidden /> Directions</Button>
              </div>
            </div>
          </div>
          <MapEmbed />
          <p className="flex gap-3 rounded-2xl bg-[#fdf1f0] p-4 text-sm text-[#8f1c19]">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            In an emergency, please go to the nearest hospital emergency department.
          </p>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
export function Footer() {
  const socials = [
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  ];
  return (
    <footer className="bg-forest-950 pb-28 pt-16 text-white/70 md:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display text-2xl font-semibold text-white">{site.name}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-mint-300">Infectious Diseases Specialist</p>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              {site.role}, {site.hospital}, {site.city}. MD & DM (Infectious Diseases), AIIMS New Delhi.
            </p>
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="press grid size-11 place-items-center rounded-xl bg-white/8 text-white hover:bg-white/15">
                    <Icon className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...c.nav, { label: "Book a consultation", href: "/#book" }, { label: "Privacy notice", href: "/privacy/" }].map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Contact</p>
            <address className="mt-4 space-y-2.5 text-[15px] not-italic">
              <p>{site.hospital}<br />{site.address.street}, {site.address.locality} {site.address.postalCode}</p>
              <p><a href={links.tel} className="hover:text-white">{site.phoneDisplay}</a></p>
              <p><a href={links.mail} className="hover:text-white">{site.email}</a></p>
            </address>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-[13px] leading-relaxed text-white/50">
          <p>{c.disclaimer}</p>
          <p className="mt-3">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
