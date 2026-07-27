import { ArchiveNav } from "@/components/archive-nav";
import { readArchive } from "@/lib/archive-storage";

export default async function TimelinePage() {
  const { archive } = await readArchive();

  // Combine events and stories into chronological sequence
  const timelineItems = [
    ...archive.events.map((e) => ({
      id: e.id,
      date: e.date,
      title: e.description,
      subtitle: `${e.type.toUpperCase()} · ${e.place || "Unknown Location"}`,
      personId: e.personId,
      type: "event" as const,
    })),
    ...archive.stories.map((s) => ({
      id: s.id,
      date: s.capturedAt.split("T")[0],
      title: s.title,
      subtitle: s.narrative,
      personId: s.personId,
      type: "story" as const,
    })),
  ].sort((a, b) => (a.date || "").localeCompare(b.date || ""));

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Chronology</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Family Timeline
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Life chapters and milestones organized by age and year.
            </p>
          </div>
        </div>

        <div className="relative border-l-2 border-[#DED8CC] ml-4 md:ml-8 pl-6 flex flex-col gap-8">
          {timelineItems.map((item) => {
            const person = archive.people.find((p) => p.id === item.personId);

            // Compute age at event if birthDate is available
            let ageLabel = "";
            const safeDate = item.date || "";
            if (person?.birthDate && safeDate) {
              const birthYear = parseInt(person.birthDate.split("-")[0]);
              const eventYear = parseInt(safeDate.split("-")[0]);
              if (!isNaN(birthYear) && !isNaN(eventYear)) {
                const age = eventYear - birthYear;
                if (age >= 0) {
                  ageLabel = `Age ${age} · `;
                }
              }
            }

            const yearStr = safeDate ? safeDate.split("-")[0] : "—";

            return (
              <div key={item.id} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#345548] border-2 border-[#FFFDF8] group-hover:scale-125 transition-transform" />

                <div className="ky-card bg-[#FFFDF8] flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B85C3C]">
                      {ageLabel}{yearStr} · {person ? `${person.givenName} ${person.familyName}` : "Family Member"}
                    </span>
                    <span className="text-[11px] bg-[#EFE9DC] text-[#345548] px-2 py-0.5 rounded font-medium capitalize">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#1E2925]">{item.title}</h3>

                  <p className="text-sm text-[#6E756F] leading-relaxed line-clamp-3">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
