import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_URL, SITE_NAME, SITE_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_TITLE = "Shreejal Giri | Video Editor & Graphic Designer in Nepal";
const SITE_DESCRIPTION =
  "Shreejal Giri is a video editor, graphic designer, and motion designer based in Nepal. Explore his portfolio, skills, and creative work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Shreejal Giri",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Shreejal Giri",
    "Shreejalgiri",
    "Shreejal Giri portfolio",
    "Shreejal Giri Nepal",
    "Shreejal Giri video editor",
    "Shreejal Giri graphic designer",
    "video editor in Nepal",
    "graphic designer in Nepal",
    "motion designer Nepal",
    "freelance video editor Nepal",
    "motion graphics designer Nepal",
    "robotics enthusiast Nepal",
    "mechatronics portfolio",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Portfolio",
  applicationName: "Shreejal Giri Portfolio",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  alternateName: "Shreejalgiri",
  url: SITE_URL,
  jobTitle: "Video Editor, Graphic Designer & Motion Designer",
  nationality: "Nepali",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NP",
  },
  knowsAbout: [
    "Video Editing",
    "Graphic Design",
    "Motion Design",
    "Motion Graphics",
    "Robotics",
    "Mechatronics",
  ],
  description:
    "Video editor, graphic designer, and motion designer based in Nepal, with a hands-on interest in robotics and mechatronics.",
  email: SITE_EMAIL,
  sameAs: Object.values(SOCIAL_LINKS),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Shreejalgiri",
  url: SITE_URL,
  inLanguage: "en",
  about: {
    "@type": "Person",
    name: SITE_NAME,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
