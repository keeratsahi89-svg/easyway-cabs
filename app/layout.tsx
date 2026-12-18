
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Easyway Cabs | Outstation Taxi & Himachal Holidays",
  description:
    "Book reliable one-way outstation taxis, Himachal holiday packages, and North India tours with Easyway Cabs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
