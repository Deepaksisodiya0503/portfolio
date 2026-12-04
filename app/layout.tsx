import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const siteUrl = "https://deepak-portfolio-bice.vercel.app";
const personId = siteUrl + "/#person";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Deepak Sisodiya | Embedded & IoT Engineer", template: "%s | Deepak Sisodiya" },
  description: "Portfolio of Deepak Sisodiya, an Embedded and IoT Engineer in Indore, India. Explore ESP32 firmware, FreeRTOS, LVGL touchscreen interfaces and connected hardware projects.",
  keywords: ["Deepak Sisodiya", "Embedded Engineer", "IoT Engineer", "Embedded Systems", "ESP32", "ESP32-S3", "FreeRTOS", "LVGL", "IoT Projects", "Indore"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Deepak Sisodiya Portfolio",
    title: "Deepak Sisodiya | Embedded & IoT Engineer",
    description: "Explore embedded firmware, ESP32 development, FreeRTOS, LVGL touchscreen interfaces and real-world IoT projects by Deepak Sisodiya.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Deepak Sisodiya | Embedded & IoT Engineer",
    description: "Embedded firmware, ESP32, FreeRTOS, LVGL and connected hardware projects.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: "ncNKTbsLoC-7CFuFXWdXVs1eMdV_drDH579gyXTU_2U" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Deepak Sisodiya",
      url: siteUrl,
      jobTitle: "Embedded & IoT Engineer",
      email: "sisodiyadeepak936@gmail.com",
      telephone: "+91 9575152563",
      address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Devi Ahilya Vishwavidyalaya" },
      sameAs: ["https://github.com/Deepaksisodiya0503", "https://www.linkedin.com/in/deepak-sisodiya"],
      knowsAbout: ["Embedded Systems", "Internet of Things", "ESP32", "ESP32-S3", "Embedded C", "C++", "FreeRTOS", "LVGL", "Firmware Development"],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl,
      name: "Deepak Sisodiya Portfolio",
      description: "Professional portfolio of Deepak Sisodiya, featuring embedded systems and IoT projects.",
      inLanguage: "en-IN",
      publisher: { "@id": personId },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable + " " + jetbrainsMono.variable}>
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
