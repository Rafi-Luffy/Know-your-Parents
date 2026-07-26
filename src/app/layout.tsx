import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Know Your Parents | Open-Source AI Legacy Engine",
  description:
    "A Next.js family legacy platform positioned as a zero-cost, open-source AI engineering project with durable archives, retrieval-ready memories, and multimodal pipeline ambitions.",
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
