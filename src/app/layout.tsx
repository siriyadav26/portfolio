import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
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

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siri V | Portfolio",
  description:
    "Computer Science Engineer | Full-Stack Developer | Problem Solver. Portfolio of Siri V — CS undergrad at JSSATE Bangalore, passionate about backend systems and scalable architecture.",
  keywords: [
    "Siri V",
    "Portfolio",
    "Computer Science",
    "Full-Stack Developer",
    "MERN Stack",
    "Backend Engineer",
  ],
  authors: [{ name: "Siri V" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Siri V | Portfolio",
    description:
      "Computer Science Engineer | Full-Stack Developer | Problem Solver",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.variable} antialiased bg-[#0f0f23] text-[#e0e0e0]`}
      >
        {children}
        <Toaster />
        {/* CRT Scanline Overlay */}
        <div className="scanline-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
