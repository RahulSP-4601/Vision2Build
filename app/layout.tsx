import type { Metadata } from "next";
import {
  Bilbo_Swash_Caps,
  Inter,
  Nunito_Sans,
  Ubuntu,
} from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const bilboSwashCaps = Bilbo_Swash_Caps({
  variable: "--font-bilbo-swash",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Vision2Build | You share the vision. We build it.",
  description:
    "Transform your business with high-converting websites. Premium web development services for e-commerce, SaaS, and custom web applications. Jo Dikhta Hai, Woh Hi Bikta Hai.",
  keywords: [
    "web development",
    "website design",
    "e-commerce",
    "SaaS development",
    "Next.js",
    "React",
    "Vision2Build",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ubuntu.variable} ${nunitoSans.variable} ${inter.variable} ${bilboSwashCaps.variable} scroll-smooth`}
    >
      <body>{children}</body>
    </html>
  );
}
