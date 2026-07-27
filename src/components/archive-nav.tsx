"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ArchiveNav() {
  const pathname = usePathname();

  const links = [
    { href: "/archive", label: "Home" },
    { href: "/archive/people", label: "People" },
    { href: "/archive/memories", label: "Memories" },
    { href: "/archive/timeline", label: "Timeline" },
    { href: "/archive/search", label: "Search" },
  ];

  return (
    <div className="bg-[#FFFDF8] border-b border-[#DED8CC] px-4 md:px-8 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#345548] text-[#FFFDF8]"
                    : "text-[#6E756F] hover:text-[#1E2925] hover:bg-[#F6F0E5]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/studio"
            className="px-3 py-1.5 rounded-lg bg-[#EFE9DC] text-[#345548] font-medium hover:bg-[#E4DCCB] transition-colors"
          >
            AI Studio →
          </Link>
          <Link
            href="/settings"
            className="px-3 py-1.5 rounded-lg border border-[#DED8CC] text-[#6E756F] font-medium hover:text-[#1E2925] hover:bg-[#F6F0E5] transition-colors"
          >
            Settings ⚙️
          </Link>
        </div>
      </div>
    </div>
  );
}
