import type { Metadata } from "next";
import { Syne, Sacramento, Montserrat } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smartybachata.com";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sacramento = Sacramento({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Smarty | Bachata Dancer & Teacher",
  description: "Smarty - Professional bachata dancer and teacher. Learn bachata with personalized classes and workshops.",
  keywords: ["smarty", "bachata", "dance", "teacher", "dance classes", "bachata lessons"],
  authors: [{ name: "Smarty" }],
  openGraph: {
    title: "Smarty | Bachata Dancer & Teacher",
    description: "Professional bachata dancer and teacher. Learn bachata with personalized classes and workshops.",
    type: "website",
    url: siteUrl,
    images: [{ url: "/DSC00042.jpeg", width: 1200, height: 630, alt: "Smarty - Bachata dancer and teacher" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smarty | Bachata Dancer & Teacher",
    description: "Professional bachata dancer and teacher.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Smarty",
              description: "Professional bachata dancer and teacher. Learn bachata with personalized classes and workshops.",
              url: siteUrl,
              image: `${siteUrl}/DSC00042.jpeg`,
              jobTitle: "Bachata Dancer & Teacher",
            }),
          }}
        />
      </head>
      <body className={`${syne.variable} ${sacramento.variable} ${montserrat.className} antialiased relative`}>
        <ScrollProgress />
        <Navigation />
        <main id="main-content" className="min-h-screen relative z-10" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {/* Modal layer: above nav (z-40) so overlays always visible */}
        <div id="modal-root" aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 2147483647, pointerEvents: "none" }} />
      </body>
    </html>
  );
}
