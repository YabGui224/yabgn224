import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YabGui224 | Backend & Mobile Software Engineer",
  description: "Portfolio of a Software Engineer specializing in NestJS Backend and Flutter Mobile development, with a passion for Data Science and AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground font-sans selection:bg-cyan-500/30 transition-colors duration-300`}
      >
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
