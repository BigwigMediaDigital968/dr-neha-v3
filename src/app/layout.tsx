import type { Metadata, Viewport } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import { site } from "@/data/site";
import { buildJsonLd } from "@/lib/schema";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const noto = Noto_Sans({ variable: "--font-noto", subsets: ["latin"], display: "swap" });

const title = `${site.name} | Infectious Diseases Specialist in Gurugram`;
const description =
  "AIIMS-trained infectious diseases specialist at Fortis Memorial Research Institute, Gurugram. Care for prolonged fever, sepsis, TB, HIV and infections in low immunity.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "infectious disease specialist Gurugram",
    "infectious disease doctor Delhi NCR",
    "prolonged fever treatment Gurugram",
    "fever for 3 weeks doctor",
    "sepsis specialist Gurugram",
    "ICU infection specialist",
    "antibiotic resistance MDR infection treatment",
    "TB specialist Gurugram",
    "HIV specialist Gurugram",
    "infection specialist cancer transplant patients",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", locale: "en_IN", url: "/", siteName: site.name, title, description },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a3a2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${figtree.variable} ${noto.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
