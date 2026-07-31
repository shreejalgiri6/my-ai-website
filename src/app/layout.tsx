import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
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

const SITE_URL = "https://shreejalgiri.com.np";
const SITE_TITLE = "Shreejal Giri · Video Editor, Graphic Designer & Robotics Enthusiast";
const SITE_DESCRIPTION =
  "Shreejal Giri (Shreejalgiri) is a Nepal-based video editor and graphic designer with a hands-on interest in robotics and mechatronics. Explore his creative portfolio, skills, and projects.";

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
    "Shreejal Giri Nepal",
    "Shreejal Giri portfolio",
    "Shreejal Giri video editor",
    "Shreejal Giri graphic designer",
    "video editing portfolio Nepal",
    "graphic design portfolio Nepal",
    "robotics enthusiast Nepal",
    "mechatronics portfolio",
    "creative developer portfolio",
  ],
  authors: [{ name: "Shreejal Giri", url: SITE_URL }],
  creator: "Shreejal Giri",
  publisher: "Shreejal Giri",
  category: "Portfolio",
  applicationName: "Shreejal Giri Portfolio",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Shreejal Giri",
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
  name: "Shreejal Giri",
  alternateName: "Shreejalgiri",
  url: SITE_URL,
  jobTitle: "Video Editor & Graphic Designer",
  nationality: "Nepali",
  knowsAbout: [
    "Video Editing",
    "Graphic Design",
    "Motion Design",
    "Robotics",
    "Mechatronics",
  ],
  description:
    "Video editor and graphic designer with a strong interest in robotics and mechatronics.",
  email: "info@shreejalgiri.com.np",
  sameAs: [
    "https://github.com/shreejalgiri6",
    "https://www.linkedin.com/in/shreejal-giri-309b02390/",
    "https://x.com/shreejal66",
    "https://www.instagram.com/shreejalgiri/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Shreejal Giri",
  alternateName: "Shreejalgiri",
  url: SITE_URL,
  inLanguage: "en",
  about: {
    "@type": "Person",
    name: "Shreejal Giri",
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
