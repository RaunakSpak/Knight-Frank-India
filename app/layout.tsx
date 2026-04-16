import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { LeadCapture } from "@/components/LeadCapture";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Knight Frank India | Luxury Real Estate Demo",
  description: "A cinematic reimagining of Knight Frank India built with Next.js, Tailwind CSS, and Framer Motion."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <LeadCapture />
      </body>
    </html>
  );
}
