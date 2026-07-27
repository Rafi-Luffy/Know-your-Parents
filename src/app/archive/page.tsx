import Link from "next/link";
import { ArchiveNav } from "@/components/archive-nav";
import { readArchive } from "@/lib/archive-storage";

export default async function ArchiveHomePage() {
  const { archive } = await readArchive();

  const peopleCount = archive.people.length;
  const storiesCount = archive.stories.length;

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        {/* HEADER WELCOME */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Family Archive Workspace</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Whose story would you like to explore today?
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/archive/memories" className="ky-btn-terracotta text-sm">
              + Add a memory
            </Link>
            <Link href="/archive/people" className="ky-btn-secondary text-sm">
              + Add family member
            </Link>
          </div>
        </div>

        {/* STATUS BANNER / ARCHIVE SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">People with Recorded Stories</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-serif text-[#1E2925]">{peopleCount}</span>
              <span className="text-xs text-[#345548]">family members</span>
            </div>
            <p className="text-xs text-[#6E756F] pt-1">
              {peopleCount > 0
                ? `${peopleCount} profiles actively documented`
                : "No family members have been added yet."}
            </p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">Preserved Memories</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-serif text-[#1E2925]">{storiesCount}</span>
              <span className="text-xs text-[#345548]">stories & recordings</span>
            </div>
            <p className="text-xs text-[#6E756F] pt-1">
              {storiesCount > 0
                ? "Your archive is active with memories."
                : "Your archive is ready for its first story."}
            </p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">Themes & Tags</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-serif text-[#1E2925]">{archive.tags.length}</span>
              <span className="text-xs text-[#345548]">topic categories</span>
            </div>
            <p className="text-xs text-[#6E756F] pt-1">
              {archive.tags.length > 0
                ? "Tags generated from narratives."
                : "Tags and themes will appear as stories are added."}
            </p>
          </div>
        </div>

        {/* RECENT MEMORIES & SUGGESTED QUESTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold font-serif text-[#1E2925]">Recently Added Stories</h2>
              <Link href="/archive/memories" className="text-sm font-semibold text-[#345548] hover:underline">
                View all stories →
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              {archive.stories.slice(0, 4).map((story) => {
                const person = archive.people.find((p) => p.id === story.personId);
                return (
                  <div key={story.id} className="ky-card bg-[#FFFDF8] flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#345548] bg-[#EFE9DC] px-2.5 py-1 rounded-md">
                        {person ? `${person.givenName} ${person.familyName} (${person.relationshipToYou})` : "Family Member"}
                      </span>
                      <span className="text-xs text-[#6E756F]">
                        {new Date(story.capturedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-xl text-[#1E2925]">{story.title}</h3>
                    <p className="text-sm text-[#6E756F] line-clamp-2">{story.narrative}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#DED8CC] text-xs text-[#6E756F]">
                      <span>Narrator: {story.narratorName}</span>
                      <span className="text-[#345548] font-medium">{story.tags.slice(0, 3).join(" • ")}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* SUGGESTED QUESTION CARD */}
            <div className="ky-card bg-[#345548] text-[#FFFDF8] flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A8B7A5]">Question of the Week</span>
              <h3 className="font-serif font-bold text-xl text-[#FFFDF8] italic">
                “What family tradition should never disappear?”
              </h3>
              <p className="text-xs text-[#A8B7A5]">
                Ask this question during your next family phone call or dinner.
              </p>
              <Link href="/archive/memories" className="ky-btn-terracotta text-xs w-full text-center mt-2">
                Record or write answer
              </Link>
            </div>

            {/* FAMILY MEMBERS QUICK VIEW */}
            <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-[#1E2925]">Family Members</h3>
                <Link href="/archive/people" className="text-xs font-semibold text-[#345548] hover:underline">
                  Manage →
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {archive.people.map((person) => (
                  <div key={person.id} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F0E5] border border-[#DED8CC]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#345548] text-[#FFFDF8] font-serif font-bold flex items-center justify-center text-sm">
                        {person.givenName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#1E2925]">{person.givenName} {person.familyName}</p>
                        <p className="text-xs text-[#6E756F]">{person.relationshipToYou}</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#345548]">
                      {person.storyIds.length} stories
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
