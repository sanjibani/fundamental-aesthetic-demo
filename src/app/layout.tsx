import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fundamental Aesthetic Medical Clinic | Orchard | Hougang | Singapore",
  description: "Experience premium medical aesthetic treatments at Fundamental Aesthetic Medical Clinic. Specializing in pigmentation, anti-aging, and acne reduction.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased selection:bg-brand-primary/20 selection:text-brand-primary`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
