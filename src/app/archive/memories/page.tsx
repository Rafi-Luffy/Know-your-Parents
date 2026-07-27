import { ArchiveNav } from "@/components/archive-nav";
import { readArchive } from "@/lib/archive-storage";
import Link from "next/link";

export default async function MemoriesPage() {
  const { archive } = await readArchive();

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Memory Bank</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Stories & Recorded Memories
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Organized recollections, interviews, and family documents preserved in your private archive.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/studio/ingestion" className="ky-btn-terracotta text-sm">
              + Add a memory
            </Link>
          </div>
        </div>

        {/* MEMORY CAPTURE FLOW BANNER */}
        <div className="ky-card bg-[#345548] text-[#FFFDF8] p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A8B7A5]">Unified Capture Workflow</span>
            <h3 className="font-serif font-bold text-xl text-[#FFFDF8]">Have a new story, audio recording, or scan to preserve?</h3>
            <p className="text-xs text-[#A8B7A5]">
              Choose to record an interview, upload audio/video/document, or write the story manually.
            </p>
          </div>
          <Link href="/studio/ingestion" className="ky-btn-terracotta text-sm whitespace-nowrap px-6">
            Begin Capture Flow →
          </Link>
        </div>

        {/* MEMORIES LIST */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-serif text-[#1E2925]">
              All Stories ({archive.stories.length})
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6E756F]">Filter by tags:</span>
              <div className="flex items-center gap-1 overflow-x-auto">
                {archive.tags.slice(0, 5).map((tag) => (
                  <span key={tag} className="text-xs bg-[#FFFDF8] border border-[#DED8CC] text-[#345548] px-2.5 py-1 rounded-full font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {archive.stories.map((story) => {
              const person = archive.people.find((p) => p.id === story.personId);
              return (
                <div key={story.id} className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#345548] bg-[#EFE9DC] px-2.5 py-1 rounded-md">
                      {person ? `${person.givenName} ${person.familyName}` : "Family Member"}
                    </span>
                    <span className="text-xs text-[#6E756F]">
                      {new Date(story.capturedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#1E2925]">{story.title}</h3>

                  <p className="text-sm text-[#1E2925] leading-relaxed font-sans bg-[#F6F0E5] p-4 rounded-xl border border-[#DED8CC]">
                    “{story.narrative}”
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {story.tags.map((tag) => (
                      <span key={tag} className="text-[11px] bg-[#EFE9DC] text-[#345548] px-2 py-0.5 rounded font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#6E756F] pt-2 border-t border-[#DED8CC]">
                    <span>Narrator: {story.narratorName}</span>
                    <span className="text-[#345548] font-medium uppercase tracking-wider text-[10px] bg-[#345548]/10 px-2 py-0.5 rounded">
                      {story.privacy}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
