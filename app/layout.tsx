import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "CMMCReady — Know your SPRS score. Fix it fast.",
  description: "Free CMMC compliance assessment for defense contractors. Find your SPRS score in 4 minutes. AI generates your SSP, POA&M, and all 14 required policies.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className={`${spaceGrotesk.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
