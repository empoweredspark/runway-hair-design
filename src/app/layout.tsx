import type { Metadata } from "next";
import { Cinzel, Poppins } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { salonInfo } from "@/lib/data/salon";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${salonInfo.name} | Premium Hair Salon in Calgary`,
    template: `%s | ${salonInfo.name}`,
  },
  description: salonInfo.about,
  keywords: [
    "Runway Hair Design",
    "hair salon Calgary",
    "hair salon Strathmore",
    "Goldwell salon Calgary",
    "dimensional colour Calgary",
    "balayage Calgary",
    "curly hair specialist Calgary",
    "spray tanning Calgary",
    "spray tanning Strathmore",
    "Ksenija Sajkunovic",
    "Mario Sajkunovic",
    "precision cutting Calgary",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: salonInfo.name,
    title: `${salonInfo.name} | ${salonInfo.tagline}`,
    description: salonInfo.about,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${poppins.variable} flex min-h-screen flex-col font-sans antialiased`}
      >
        <Header />
        <main className="relative z-0 w-full flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}