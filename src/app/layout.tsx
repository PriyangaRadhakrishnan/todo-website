import type { Metadata } from "next";
import { Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Neon | Futuresync Todo Tasks",
  description: "An industrial-grade futuristic cyber-themed task manager.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${geistMono.variable} antialiased min-h-screen relative`}
      >
        <div className="cyber-grid pointer-events-none opacity-50" />
        <main className="relative z-10 flex min-h-screen flex-col items-center p-6 md:p-12">
          {children}
        </main>
      </body>
    </html>
  );
}
