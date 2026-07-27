"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function StudioNav() {
  const pathname = usePathname();

  const links = [
    { href: "/studio", label: "Studio Home" },
    { href: "/studio/ingestion", label: "Ingestion & OCR" },
    { href: "/studio/graph", label: "Family Graph" },
    { href: "/studio/retrieval", label: "Hybrid Retrieval" },
    { href: "/studio/advisor", label: "Archive Assistant" },
    { href: "/studio/evals", label: "Evaluations & Refusals" },
  ];

  return (
    <div className="bg-[#1E2925] text-[#FFFDF8] border-b border-[#345548] px-4 md:px-8 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-xs font-mono text-[#C99A3D] px-2 py-0.5 rounded bg-[#C99A3D]/10 mr-2 border border-[#C99A3D]/30">
            ADVANCED AI STUDIO
          </span>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  isActive
                    ? "bg-[#345548] text-[#FFFDF8]"
                    : "text-[#A8B7A5] hover:text-[#FFFDF8] hover:bg-[#345548]/40"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Link
            href="/architecture"
            className="px-3 py-1.5 rounded-lg bg-[#C99A3D] text-[#1E2925] font-semibold hover:bg-[#B88A2D] transition-colors"
          >
            Architecture Case Study →
          </Link>
        </div>
      </div>
    </div>
  );
}
