import { StudioNav } from "@/components/studio-nav";
import { readArchive } from "@/lib/archive-storage";
import { queryArchiveMemories } from "@/lib/retrieval";

interface StudioRetrievalPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function StudioRetrievalPage({ searchParams }: StudioRetrievalPageProps) {
  const { q } = await searchParams;
  const queryText = q?.trim() || "What values did my mother repeat?";

  const { archive } = await readArchive();
  const retrievalResult = await queryArchiveMemories(archive, queryText);

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Ranking Engine</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Hybrid Vector, Lexical & Graph Retrieval
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Inspect multi-component retrieval scoring: Cosine Semantic Similarity + BM25 Lexical + Graph Relationship Traversal.
            </p>
          </div>
        </div>

        {/* QUERY INPUT */}
        <form method="GET" action="/studio/retrieval" className="flex items-center gap-3">
          <input
            type="text"
            name="q"
            defaultValue={queryText}
            placeholder="Test query..."
            className="ky-input font-mono text-sm flex-1"
          />
          <button type="submit" className="ky-btn-primary text-sm px-6">
            Execute Retrieval
          </button>
        </form>

        {/* SCORES BREAKDOWN RESULTS */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold font-serif text-[#1E2925]">
            Ranked Memory Candidates ({retrievalResult.matches.length})
          </h2>

          <div className="flex flex-col gap-4">
            {retrievalResult.matches.map((item, idx) => (
              <div key={item.storyId} className="ky-card bg-[#FFFDF8] flex flex-col gap-4 border border-[#DED8CC]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#345548] text-[#FFFDF8] font-mono text-xs font-bold flex items-center justify-center">
                      #{idx + 1}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-[#1E2925]">{item.title}</h3>
                  </div>
                  <span className="text-sm font-mono font-bold text-[#345548] bg-[#EFE9DC] px-3 py-1 rounded-md">
                    Total Score: {item.score}
                  </span>
                </div>

                <p className="text-sm text-[#6E756F] leading-relaxed italic bg-[#F6F0E5] p-3 rounded-lg border border-[#DED8CC]">
                  “{item.excerpt}”
                </p>

                {/* COMPONENT SCORE BREAKDOWN BAR */}
                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#DED8CC] text-xs font-mono">
                  <div className="flex flex-col gap-1">
                    <span className="text-[#6E756F]">Vector Similarity</span>
                    <span className="font-bold text-[#1E2925]">{item.vectorScore}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[#6E756F]">Lexical Score</span>
                    <span className="font-bold text-[#1E2925]">{item.lexicalScore}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[#6E756F]">Graph Boost</span>
                    <span className="font-bold text-[#1E2925]">+{item.graphBoost}</span>
                  </div>
                </div>

                <div className="text-xs text-[#345548] font-mono bg-[#EFE9DC] p-2.5 rounded">
                  Reasons: {item.reasons.join(" • ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
