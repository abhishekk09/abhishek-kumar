import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, profile, experience, skills, education } from "./_data/resume";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${profile.name} | Tech Lead & Engineering Manager (React Native, React, Node.js)`;
const description =
  "Abhishek Kumar is a Bangalore-based Tech Lead and Engineering Manager with 10+ years building consumer mobile and web products at MPL, Wakefit, HAANAA and JUMBO. React Native, React, Next.js, TypeScript, Node.js and AWS.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Abhishek Kumar",
    "Tech Lead",
    "Engineering Manager",
    "React Native developer",
    "React Native Tech Lead",
    "React developer Bangalore",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Frontend Lead",
    "Mobile engineering manager",
    "MPL",
    "Wakefit",
    "HAANAA",
    "JUMBO",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: `${profile.name} Portfolio`,
    title,
    description,
    locale: "en_IN",
    firstName: "Abhishek",
    lastName: "Kumar",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  verification: {
    google: "XwK6LpJ5giv1HQiMMQ06_4KNcjCTGHdZ5AlPLAoTAfA",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}${profile.headshot}`,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: experience[0].company },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: skills.flatMap((s) => s.items).slice(0, 25),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
