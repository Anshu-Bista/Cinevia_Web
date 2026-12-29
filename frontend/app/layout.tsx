import type { Metadata } from "next";
import "./globals.css";

import { poppins, playfair } from "@/theme/fonts";

export const metadata: Metadata = {
  title: "Cinevia | Discover Your Next Movie",
  description: "Discover movies and book your cinema experience with Cinevia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}