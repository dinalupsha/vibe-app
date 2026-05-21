import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vibe - Cyberpunk Dark Experience",
  description: "Deep black background, neon cards, and gradient text.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${orbitron.variable} ${inter.variable} antialiased min-h-screen bg-[#020204] text-[#f0f0f5] relative`}
        suppressHydrationWarning
      >
        <div className="cyber-grid" />
        <div className="scanlines" />
        {children}
      </body>
    </html>
  );
}
