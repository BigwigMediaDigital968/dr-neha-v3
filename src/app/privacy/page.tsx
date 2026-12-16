import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Header, MobileCtaBar } from "@/components/client";
import { Footer } from "@/components/sections";
import { Container, Tag } from "@/components/ui";
import { site } from "@/data/site";
import { privacy } from "@/data/privacy";

export const metadata: Metadata = {
  title: `Privacy notice | ${site.name}`,
  description: "How personal data shared through this website is used and protected, and how to exercise your rights.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="main" className="pb-16 md:pb-24">
        <section id="top" aria-labelledby="privacy-title" className="relative overflow-hidden bg-forest-900 pb-14 pt-32 text-white md:pb-20 md:pt-40">
          <div className="pointer-events-none absolute -right-20 -top-40 size-[480px] rounded-full bg-sky-600/20 blur-3xl" aria-hidden />
          <Container className="relative">
            <Tag dark>Privacy</Tag>
            <h1 id="privacy-title" className="display mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold">
              Privacy notice
            </h1>
            <p className="mt-3 text-white/70">Last updated {privacy.updated}</p>
          </Container>
        </section>

        <Container className="mt-12 grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-[28px] bg-linear-to-br from-mint-100 via-mint-50 to-sky-100 p-7 lg:sticky lg:top-24">
              <p className="flex items-center gap-2 text-sm font-semibold text-forest-700">
                <ShieldCheck className="size-4" aria-hidden /> In short
              </p>
              <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink">
                {privacy.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </aside>
          <article className="rounded-[28px] bg-white p-7 md:p-10 lg:col-span-8">
            {privacy.sections.map((sec) => (
              <section key={sec.h} className="border-b border-line py-7 first:pt-0">
                <h2 className="display text-2xl font-semibold">{sec.h}</h2>
                {sec.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-forest-600">
                    {sec.list.map((l) => (
                      <li key={l.slice(0, 30)}>{l}</li>
                    ))}
                  </ul>
                )}
                {sec.p?.map((p) => (
                  <p key={p.slice(0, 30)} className="mt-4 leading-relaxed text-muted">{p}</p>
                ))}
              </section>
            ))}
            <section className="pt-7">
              <h2 className="display text-2xl font-semibold">Contact for privacy requests</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {privacy.grievance.name} ·{" "}
                <a href={`mailto:${privacy.grievance.email}`} className="font-semibold text-forest-700 underline underline-offset-2">
                  {privacy.grievance.email}
                </a>
                . We aim to respond within the time the DPDP Rules allow.
              </p>
            </section>
          </article>
        </Container>
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
