import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Samuel Shaefer – Swift Ridge Law",
  description: "Strategic Counsel for Founders, Operators and Investors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        {children}

        {/* Toast container (global) */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#0B1B2A",
              color: "#fff",
            },
            success: {
              style: {
                background: "#1f7a4d",
              },
            },
            error: {
              style: {
                background: "#b91c1c",
              },
            },
          }}
        />
      </body>
    </html>
  );
}