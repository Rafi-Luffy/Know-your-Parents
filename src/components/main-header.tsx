"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MainHeader() {
  const pathname = usePathname();

  const isArchiveRoute = pathname.startsWith("/archive");
  const isStudioRoute = pathname.startsWith("/studio");

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#DED8CC] px-4 md:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-[#345548] text-[#FFFDF8] flex items-center justify-center font-serif text-xl font-bold shadow-sm group-hover:bg-[#29453A] transition-colors">
            K
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg leading-tight text-[#1E2925]">
              Know Your Parents
            </span>
            <span className="text-[11px] text-[#6E756F] font-sans tracking-wide">
              Family Memory Archive
            </span>
          </div>
        </Link>

        {/* Global Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1E2925]">
          <Link href="/#how-it-works" className="hover:text-[#345548] transition-colors">
            How it works
          </Link>
          <Link href="/#questions" className="hover:text-[#345548] transition-colors">
            Questions
          </Link>
          <Link href="/#privacy" className="hover:text-[#345548] transition-colors">
            Privacy
          </Link>
          <Link href="/architecture" className="flex items-center gap-1.5 hover:text-[#345548] transition-colors">
            <span>AI Architecture</span>
            <span className="text-[10px] uppercase tracking-wider bg-[#345548]/10 text-[#345548] px-1.5 py-0.5 rounded font-semibold">
              For engineers
            </span>
          </Link>
          <Link href="/architecture#open-source" className="hover:text-[#345548] transition-colors">
            Open Source
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/archive"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[40px] flex items-center justify-center ${
              isArchiveRoute
                ? "bg-[#345548] text-[#FFFDF8]"
                : "bg-[#FFFDF8] border border-[#DED8CC] text-[#1E2925] hover:bg-[#F6F0E5]"
            }`}
          >
            Open Archive
          </Link>
          <Link
            href="/studio"
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors min-h-[40px] flex items-center justify-center ${
              isStudioRoute
                ? "bg-[#345548] text-[#FFFDF8]"
                : "bg-[#EFE9DC] text-[#345548] hover:bg-[#E4DCCB]"
            }`}
          >
            AI Studio
          </Link>
        </div>
      </div>
    </header>
  );
}
