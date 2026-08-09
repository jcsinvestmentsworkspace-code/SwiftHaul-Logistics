import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://swifthaul.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SwiftHaul Logistics | Student Luggage Pickup & Delivery in Ghana",
  description:
    "SwiftHaul makes student luggage pickup and delivery simple, affordable and convenient across campuses and major Ghanaian routes.",
  keywords: [
    "SwiftHaul",
    "luggage delivery Ghana",
    "student courier Ghana",
    "Legon delivery",
    "campus luggage pickup",
  ],
  openGraph: {
    title: "SwiftHaul Logistics | Student Luggage Pickup & Delivery in Ghana",
    description:
      "Book luggage pickup and delivery between campuses, hostels, and home. Verified drivers, student-friendly pricing.",
    url: siteUrl,
    siteName: "SwiftHaul Logistics",
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwiftHaul Logistics | Student Luggage Pickup & Delivery",
    description:
      "Book luggage pickup and delivery between campuses, hostels, and home in Ghana.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}>
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
