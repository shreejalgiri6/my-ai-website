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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Shreejalgiri · Video Editor, Graphic Designer & Robotics Enthusiast",
    template: "%s | Shreejalgiri",
  },
  description:
    "Portfolio of Shreejalgiri, a creative developer-minded video editor and graphic designer with a deep interest in robotics and mechatronics.",
  keywords: [
    "Shreejalgiri",
    "Shreejal Giri",
    "video editing portfolio",
    "graphic design portfolio",
    "robotics enthusiast",
    "mechatronics",
  ],
  authors: [{ name: "Shreejalgiri", url: SITE_URL }],
  creator: "Shreejalgiri",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Shreejalgiri",
    title: "Shreejalgiri · Video Editor, Graphic Designer & Robotics Enthusiast",
    description:
      "Portfolio of Shreejalgiri, a creative developer-minded video editor and graphic designer with a deep interest in robotics and mechatronics.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreejalgiri · Video Editor, Graphic Designer & Robotics Enthusiast",
    description:
      "Portfolio of Shreejalgiri, a creative developer-minded video editor and graphic designer with a deep interest in robotics and mechatronics.",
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
  name: "Shreejalgiri",
  url: SITE_URL,
  jobTitle: "Video Editor & Graphic Designer",
  knowsAbout: [
    "Video Editing",
    "Graphic Design",
    "Robotics",
    "Mechatronics",
  ],
  description:
    "Video editor and graphic designer with a strong interest in robotics and mechatronics.",
  email: "info@shreejalgiri.com.np",
  sameAs: [
    "https://github.com/shreejalgiri6",
    "https://www.linkedin.com/in/shreejal-giri-309b02390/",
  ],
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
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
