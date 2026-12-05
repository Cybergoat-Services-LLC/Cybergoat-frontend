import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { ModalsProvider } from "./components/site-modals";
import AuthProvider from "./components/AuthProvider";
import GoogleStructuredData from "./components/GoogleStructuredData";
import { SOCIAL_LINKS } from "@/config/socials";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cybergoat.ae"),
  title: {
    default: "CyberGOAT | Sovereign AI GRC & Workforce Competency Platform (UAE & GCC)",
    template: "%s | CyberGOAT Services LLC",
  },
  description:
    "UAE-sovereign AI GRC SaaS platform in Dubai Silicon Oasis. Automate continuous compliance across DESC ISR v3.1, UAE Federal PDPL, CBUAE, UAE IA, and ISO/IEC 27001:2022 with zero-data-egress residency and verified EC-Council workforce competency.",
  keywords: [
    "Sovereign AI GRC UAE",
    "DESC ISR v3.1 Compliance Software",
    "UAE PDPL Automation Platform",
    "CBUAE Cyber Risk Governance",
    "UAE IA Regulation M3",
    "ISO 27001 Compliance Dubai",
    "Workforce Competency GRC",
    "GCC Cybersecurity Governance",
    "GRC SaaS Dubai Silicon Oasis",
    "EC-Council Authorized Partner ECRS21832",
  ],
  authors: [{ name: "CyberGOAT Services LLC", url: "https://www.cybergoat.ae" }],
  openGraph: {
    title: "CyberGOAT | Sovereign AI GRC & Workforce Competency Platform (UAE & GCC)",
    description:
      "Automate DESC ISR v3.1, UAE PDPL, CBUAE, and ISO/IEC 27001:2022 compliance with in-country UAE data residency and cryptographic EC-Council workforce evidence ingestion.",
    url: "https://www.cybergoat.ae",
    siteName: "CyberGOAT Sovereign GRC",
    images: [
      {
        url: "/cg-assets/grc_cyber_shield.png",
        width: 1200,
        height: 630,
        alt: "CyberGOAT Sovereign AI GRC & Workforce Competency Platform",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CyberGOAT | Sovereign AI GRC & Workforce Competency Platform",
    description:
      "Continuous GCC compliance automation (DESC ISR v3.1, UAE PDPL, CBUAE, ISO 27001) with zero-egress UAE residency and verified workforce evidence.",
    site: SOCIAL_LINKS.twitterHandle,
    creator: SOCIAL_LINKS.twitterHandle,
    images: ["/cg-assets/grc_cyber_shield.png"],
  },
  alternates: {
    canonical: "https://www.cybergoat.ae",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <GoogleStructuredData />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        <AuthProvider>
          <ModalsProvider>
            {children}
            <Analytics />
          </ModalsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
