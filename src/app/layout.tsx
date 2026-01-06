import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GOR Champion - Booking Lapangan Futsal & Badminton",
  description: "Lapangan Futsal & Badminton Profesional. Vinyl Terbaru, Lampu Terang. Booking via WA, Cepat & Mudah.",
  keywords: ["GOR", "Futsal", "Badminton", "Booking Lapangan", "Lapangan Futsal Jakarta", "Lapangan Badminton"],
  authors: [{ name: "GOR Champion Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "GOR Champion - Booking Lapangan Futsal & Badminton",
    description: "Lapangan Profesional, Vinyl Terbaru, Lampu Terang. Booking via WA, Cepat & Mudah.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GOR Champion - Booking Lapangan Futsal & Badminton",
    description: "Lapangan Profesional, Vinyl Terbaru, Lampu Terang. Booking via WA, Cepat & Mudah.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
