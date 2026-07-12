import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/data";
import "./globals.css";

// Font families are defined as CSS custom properties in globals.css (see
// --font-display / --font-body / --font-mono), using curated system-font
// stacks — crisp everywhere, zero network dependency, no layout shift.
// To use Google Fonts instead (e.g. Space Grotesk + Inter + IBM Plex Mono),
// import next/font/google here and pass the generated `variable` classNames
// into the <body> className below in place of the empty strings.

const siteUrl = "https://syednajeebahmed.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Operations Leader | Customer Experience & Team Performance`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Syed Najeeb Ahmed",
    "Operations Leader",
    "Team Manager",
    "Customer Experience",
    "Amazon",
    "Best Buy",
    "AI Productivity",
    "Performance Coaching",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "profile",
    title: `${profile.name} — Operations Leader`,
    description: profile.subhead,
    url: siteUrl,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Operations Leader`,
    description: profile.subhead,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Operations Leader",
    email: profile.email,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    description: profile.summary,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
