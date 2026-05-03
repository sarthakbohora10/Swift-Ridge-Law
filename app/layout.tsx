import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ToastProvider from "@/Components/ToastProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Swift Ridge Law",
  description: "Strategic Counsel for Founders, Operators and Investors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-[#1A1A1A] antialiased`}>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
