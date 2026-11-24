import type { Metadata } from "next";
import { Poppins, Playfair_Display, Caveat, Shadows_Into_Light, Bitter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const shadowScript = Shadows_Into_Light({
  variable: "--font-shadow",
  subsets: ["latin"],
  weight: ["400"],
});

const bitter = Bitter({
  variable: "--font-bitter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Paara Utshob 2026 | Changing Country through Communities",
  description:
    "You are invited to Paara Utshob — the only street festival in Dhaka celebrating kindness & care. 4 December 2026, 11:00 AM, Baridhara Diplomatic Zone.",
  keywords: [
    "Paara Utshob",
    "Baridhara",
    "Dhaka street festival",
    "Heroes for All",
    "community festival Dhaka",
    "Bangladesh festival 2026",
  ],
  authors: [{ name: "Heroes for All" }],
  openGraph: {
    title: "Paara Utshob 2026 — You are Invited",
    description:
      "Come and enjoy the day with family & friends — 4 December 2026, Baridhara Diplomatic Zone.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${playfair.variable} ${caveat.variable} ${shadowScript.variable} ${bitter.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
