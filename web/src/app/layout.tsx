import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fikri | Digital Storyteller",
  description:
    "Personal site for Fikri — product thinker, developer, and storyteller crafting human-centered digital experiences.",
  openGraph: {
    title: "Fikri | Digital Storyteller",
    description:
      "Explore Fikri's story, recent projects, and ways to collaborate on mindful digital products.",
    url: "https://agentic-d2d0bfec.vercel.app",
    siteName: "Fikri",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fikri | Digital Storyteller",
    description:
      "Explore Fikri's story, recent projects, and ways to collaborate on mindful digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
