import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google"; 
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "Jayanth | Developer Portfolio",
  description:
    "Explore the portfolio of Jayanth Bandameedi, a software developer building full-stack, machine-learning, and interactive web experiences.",
  openGraph: {
    title: "Jayanth | Developer Portfolio",
    description:
      "Full-stack development, machine learning, and interactive web experiences by Jayanth Bandameedi.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jayanth | Developer Portfolio",
    description:
      "Full-stack development, machine learning, and interactive web experiences by Jayanth Bandameedi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      {/* We moved the body styling here! */}
      <body className="font-sans bg-[#f8f9fa] text-black antialiased selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}