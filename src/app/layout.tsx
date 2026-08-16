import type { Metadata } from "next";
import { Fraunces, Outfit, DM_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Henok Kalayu | Cinematographer & Visual Storyteller",
  description:
    "Crafting images that outlast the frame. Cinematographer and visual storyteller based in Addis Ababa, working worldwide.",
  keywords: [
    "Henok Kalayu",
    "cinematographer",
    "videographer",
    "visual storyteller",
    "filmmaker",
    "portfolio",
    "Addis Ababa",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${outfit.variable} ${dmMono.variable} antialiased`}
        style={{ background: "#0A0A0A", color: "#F5F5F5" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
