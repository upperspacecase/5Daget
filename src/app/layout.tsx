import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "5Daget — AI Agents That Work While You Sleep",
  description:
    "Autonomous AI agents that find podcast guests, research leads, and complete tasks around the clock. Wake up to results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
