import type { Metadata, Viewport } from "next";
import { site } from "@/lib/data";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import NewYearGreeting from "@/components/NewYearGreeting";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skybell.lk"),
  title: {
    default: "SkyBell (Pvt) Ltd | IT, Networking, Software & AI Solutions in Sri Lanka",
    template: "%s | SkyBell (Pvt) Ltd",
  },
  description:
    "SkyBell (Pvt) Ltd is Sri Lanka's trusted technology partner — networking, CCTV & security, PABX, structured cabling, custom software, AI & automation, and cloud solutions for SMEs, hospitality and commercial clients.",
  keywords: [
    "SkyBell",
    "networking Sri Lanka",
    "CCTV Sri Lanka",
    "PABX solutions",
    "structured cabling",
    "IT infrastructure Colombo",
    "ELV solutions Sri Lanka",
    "custom software development Sri Lanka",
    "AI solutions Sri Lanka",
    "mobile app development Sri Lanka",
    "IT consulting Sri Lanka",
  ],
  openGraph: {
    title: "SkyBell (Pvt) Ltd | IT, Networking, Software & AI Solutions in Sri Lanka",
    description:
      "Trusted technology partner delivering networking, security, PABX, custom software, AI automation and cloud solutions across Sri Lanka.",
    url: "https://skybell.lk",
    siteName: "SkyBell (Pvt) Ltd",
    locale: "en_LK",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0a1730",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SkyBell (Pvt) Ltd",
  url: "https://skybell.lk",
  logo: "https://skybell.lk/images/logo-full.png",
  image: "https://skybell.lk/opengraph-image.jpg",
  description:
    "IT, managed WiFi, networking, CCTV & security, PABX, structured cabling, software and AI solutions across Sri Lanka.",
  telephone: "+94711211217",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 70. 12.B, YMBA Building",
    addressLocality: "Colombo 08",
    addressCountry: "LK",
  },
  areaServed: "LK",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Header />
        {children}
        <Footer />
        <FloatingActions />
        <NewYearGreeting />
      </body>
    </html>
  );
}
