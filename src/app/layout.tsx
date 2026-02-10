import type { Metadata } from "next";
import { Outfit, Rajdhani } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingNavbar from "@/components/FloatingNavbar";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "James - Personal Portfolio",
  description: "XR Developer & Creative Technologist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${rajdhani.variable} font-sans`}>
      <body
        className="antialiased bg-[#030014] text-slate-200 overflow-x-hidden"
      >
        <SmoothScroll>
          <FloatingNavbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
