import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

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
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
