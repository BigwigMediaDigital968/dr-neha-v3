import { Header, MobileCtaBar, RevealObserver } from "@/components/client";
import { faqJsonLd, ldScript } from "@/lib/schema";
import { faqs } from "@/data/content";
import {
  Hero,
  TrustStrip,
  Bento,
  WhenToConsult,
  Expertise,
  VaxPromo,
  About,
  KnowDoctor,
  Process,
  Refer,
  Academics,
  Testimonials,
  Tips,
  Faq,
  Book,
  Footer,
} from "@/components/sections";

// v2 "Clinical Green": single landing page, in-page anchor navigation.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqJsonLd(faqs))} />
      <a
        href="#main"
        className="sr-only z-60 rounded-xl bg-forest-700 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header bookHref="#book" />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Bento />
        <WhenToConsult />
        <Expertise />
        <VaxPromo />
        <About />
        <KnowDoctor />
        <Process />
        <Refer />
        <Academics />
        <Testimonials />
        <Tips />
        <Faq />
        <Book />
      </main>
      <Footer />
      <MobileCtaBar bookHref="#book" />
      <RevealObserver />
    </>
  );
}
