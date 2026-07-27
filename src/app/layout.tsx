import type { Metadata } from "next";
import "./globals.css";
import { MainHeader } from "@/components/main-header";

export const metadata: Metadata = {
  title: "Know Your Parents | A Private Home for Family Stories",
  description:
    "Ask meaningful questions, preserve answers in their own voice, and build a private family memory archive that remains searchable, portable, and yours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F6F0E5] text-[#1E2925] font-sans antialiased">
        <MainHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
