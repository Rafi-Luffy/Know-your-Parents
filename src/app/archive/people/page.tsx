import { ArchiveNav } from "@/components/archive-nav";
import { readArchive } from "@/lib/archive-storage";
import Link from "next/link";

export default async function PeoplePage() {
  const { archive } = await readArchive();

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Family Profiles</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              People & Family Members
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Start with their name, family role, and a short note. You can add dates, places, and relationships later.
            </p>
          </div>
          <button className="ky-btn-primary text-sm min-h-[44px]">
            + Add family member
          </button>
        </div>

        {archive.people.length === 0 ? (
          <div className="ky-card bg-[#FFFDF8] p-12 text-center flex flex-col items-center gap-4">
            <span className="text-4xl">👥</span>
            <h2 className="text-2xl font-bold font-serif text-[#1E2925]">Every family archive begins with one person.</h2>
            <p className="text-sm text-[#6E756F] max-w-md">
              Add a parent, grandparent or another family member, then begin with a question or upload an existing memory.
            </p>
            <button className="ky-btn-primary text-sm mt-2">
              Add a family member
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archive.people.map((person) => {
              const stories = archive.stories.filter((s) => s.personId === person.id);
              return (
                <div key={person.id} className="ky-card bg-[#FFFDF8] flex flex-col gap-4 relative">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#345548] text-[#FFFDF8] font-serif text-xl font-bold flex items-center justify-center border-2 border-[#DED8CC]">
                        {person.givenName[0]}
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-xl text-[#1E2925]">
                          {person.givenName} {person.familyName}
                        </h3>
                        <p className="text-xs font-semibold text-[#345548]">
                          {person.preferredName ? `“${person.preferredName}” · ` : ""}{person.relationshipToYou}
                        </p>
                      </div>
                    </div>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${person.isLiving ? "bg-[#3F725A]/15 text-[#3F725A]" : "bg-[#6E756F]/15 text-[#6E756F]"}`}>
                      {person.isLiving ? "Living" : "Deceased"}
                    </span>
                  </div>

                  <p className="text-xs text-[#6E756F] line-clamp-3 bg-[#F6F0E5] p-3 rounded-lg border border-[#DED8CC]">
                    {person.biography || "No short biography provided yet."}
                  </p>

                  <div className="flex items-center justify-between text-xs text-[#6E756F] pt-2 border-t border-[#DED8CC]">
                    <span>Birthplace: {person.birthPlace || "Unknown"}</span>
                    <span className="font-bold text-[#1E2925]">{stories.length} memories</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <Link href={`/archive/search?q=${encodeURIComponent(person.givenName)}`} className="ky-btn-secondary text-xs flex-1 text-center py-2 min-h-[36px]">
                      Ask a question
                    </Link>
                    <Link href={`/archive/memories`} className="ky-btn-primary text-xs flex-1 text-center py-2 min-h-[36px]">
                      View memories
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
