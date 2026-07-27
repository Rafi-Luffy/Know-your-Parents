import { ArchiveNav } from "@/components/archive-nav";
import { readArchive } from "@/lib/archive-storage";
import Link from "next/link";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() || "";

  const { archive } = await readArchive();

  // Filter memories matching query
  const matchingStories = query
    ? archive.stories.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) ||
          s.narrative.toLowerCase().includes(query.toLowerCase()) ||
          s.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : archive.stories;

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Memory Search</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Natural Language Search
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Search across stories, places, events, and relationships with grounded citations.
            </p>
          </div>
        </div>

        {/* SEARCH INPUT FORM */}
        <form method="GET" action="/archive/search" className="flex items-center gap-3">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Ask a question (e.g., What values did my mother repeat?)..."
            className="ky-input text-base flex-1"
          />
          <button type="submit" className="ky-btn-primary text-sm px-6">
            Search
          </button>
        </form>

        {/* RESULTS SECTION */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif text-[#1E2925]">
              {query ? `Results for “${query}” (${matchingStories.length})` : `All Indexed Memories (${matchingStories.length})`}
            </h2>
            <Link href="/studio/retrieval" className="text-xs font-semibold text-[#345548] hover:underline">
              Inspect Vector & Graph Scores →
            </Link>
          </div>

          {matchingStories.length === 0 ? (
            <div className="ky-card bg-[#FFFDF8] p-10 text-center flex flex-col items-center gap-3">
              <span className="text-3xl">🔍</span>
              <h3 className="text-xl font-serif font-bold text-[#1E2925]">No matching memories found</h3>
              <p className="text-sm text-[#6E756F]">
                Try searching for keywords like “mother”, “education”, “migration”, or “patience”.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {matchingStories.map((story) => {
                const person = archive.people.find((p) => p.id === story.personId);
                return (
                  <div key={story.id} className="ky-card bg-[#FFFDF8] flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#345548] bg-[#EFE9DC] px-2.5 py-1 rounded-md">
                        {person ? `${person.givenName} ${person.familyName} (${person.relationshipToYou})` : "Family Member"}
                      </span>
                      <span className="text-xs text-[#6E756F]">Source Citation: {story.id}</span>
                    </div>

                    <h3 className="font-serif font-bold text-xl text-[#1E2925]">{story.title}</h3>

                    <p className="text-sm text-[#1E2925] leading-relaxed bg-[#F6F0E5] p-3 rounded-lg border border-[#DED8CC]">
                      “{story.narrative}”
                    </p>

                    <div className="flex items-center justify-between pt-2 text-xs text-[#6E756F]">
                      <span className="flex items-center gap-1 text-[#345548] font-medium">
                        ✓ Grounded in Family Evidence
                      </span>
                      <span>Tags: {story.tags.join(", ")}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
