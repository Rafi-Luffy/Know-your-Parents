import Link from "next/link";

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col pb-20">
      {/* HERO SECTION */}
      <section className="bg-[#1E2925] text-[#FFFDF8] py-16 px-4 md:px-8 border-b border-[#345548]">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#345548] text-[#C99A3D] text-xs font-mono font-semibold uppercase tracking-wider w-fit">
            AI Engineering Case Study
          </div>

          <h1 className="text-4xl md:text-6xl font-bold font-serif text-[#FFFDF8] max-w-4xl leading-tight">
            An open-source family memory system built beyond the chatbot.
          </h1>

          <p className="text-lg md:text-xl text-[#A8B7A5] max-w-3xl leading-relaxed font-sans">
            Know Your Parents demonstrates multimodal ingestion, durable archival storage, hybrid graph and vector retrieval, grounded agents, local inference and measurable safety behavior.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href="/archive" className="ky-btn-terracotta text-sm px-6">
              Explore Live Demo
            </Link>
            <a
              href="https://github.com/Rafi-Luffy/Know-your-Parents"
              target="_blank"
              rel="noopener noreferrer"
              className="ky-btn-secondary text-sm px-6 bg-[#345548] text-[#FFFDF8] border-[#345548] hover:bg-[#29453A]"
            >
              View GitHub Repository ↗
            </a>
            <Link href="/studio" className="ky-btn-secondary text-sm px-6 bg-transparent text-[#A8B7A5] border-[#A8B7A5] hover:bg-[#345548]/30">
              Open AI Studio
            </Link>
          </div>
        </div>
      </section>

      {/* CORE ARCHITECTURE SECTIONS */}
      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-12 flex flex-col gap-16">
        {/* 1. DURABLE ARCHIVE */}
        <section className="flex flex-col gap-6">
          <div className="border-b border-[#DED8CC] pb-4">
            <span className="text-xs font-mono text-[#345548] uppercase tracking-wider">Layer 01</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E2925] pt-1">Durable Archival Storage</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-base text-[#6E756F] leading-relaxed">
              Family archives require decades-long stability. The archive uses a versioned, portable JSON schema with SHA-256 integrity hashing, atomic temp-file swaps, and automatic snapshot backups. The format is designed so that families can inspect, export, or migrate their memories without vendor lock-in.
            </p>
            <div className="ky-card bg-[#FFFDF8] font-mono text-xs text-[#1E2925] flex flex-col gap-2">
              <span className="text-[#345548] font-bold">Storage Features:</span>
              <ul className="list-disc pl-4 space-y-1 text-[#6E756F]">
                <li>Versioned schema validation (`schemaVersion: 1`)</li>
                <li>Atomic writes with temporary file swap & prune</li>
                <li>SHA-256 integrity verification file (`integrity.json`)</li>
                <li>JSON & CSV export pipeline</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 2. MULTIMODAL INGESTION */}
        <section className="flex flex-col gap-6">
          <div className="border-b border-[#DED8CC] pb-4">
            <span className="text-xs font-mono text-[#345548] uppercase tracking-wider">Layer 02</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E2925] pt-1">Multimodal Ingestion Pipeline</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-base text-[#6E756F] leading-relaxed">
              Real-world family materials arrive as audio cassettes, phone recordings, handwritten recipes, and old documents. The ingestion engine integrates <code className="font-mono text-xs bg-[#EFE9DC] px-1 py-0.5 rounded">faster-whisper</code> for speech-to-text, <code className="font-mono text-xs bg-[#EFE9DC] px-1 py-0.5 rounded">pyannote.audio</code> for speaker separation, and <code className="font-mono text-xs bg-[#EFE9DC] px-1 py-0.5 rounded">PaddleOCR</code> for document scanning.
            </p>
            <div className="ky-card bg-[#FFFDF8] font-mono text-xs text-[#1E2925] flex flex-col gap-2">
              <span className="text-[#345548] font-bold">Ingestion Stages:</span>
              <ul className="list-disc pl-4 space-y-1 text-[#6E756F]">
                <li>Upload & media validation</li>
                <li>Local Whisper audio transcription</li>
                <li>PaddleOCR text extraction for scans</li>
                <li>Sentence chunking & entity normalization</li>
                <li>Archive commit & source provenance attachment</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. HYBRID MEMORY */}
        <section className="flex flex-col gap-6">
          <div className="border-b border-[#DED8CC] pb-4">
            <span className="text-xs font-mono text-[#345548] uppercase tracking-wider">Layer 03</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E2925] pt-1">Hybrid Vector & Graph Memory</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-base text-[#6E756F] leading-relaxed">
              Standard top-K vector search alone fails to capture kinematic relationships (e.g. “What did my mother’s brother do?”). Know Your Parents combines ChromaDB vector similarity (50%) with BM25 lexical matching (30%) and 2-hop graph relationship traversal (20%) to rank candidates accurately.
            </p>
            <div className="ky-card bg-[#FFFDF8] font-mono text-xs text-[#1E2925] flex flex-col gap-2">
              <span className="text-[#345548] font-bold">Scoring Formula:</span>
              <p className="text-[#6E756F] bg-[#F6F0E5] p-3 rounded border border-[#DED8CC]">
                Score = 0.5 * Cosine(Semantic) + 0.3 * BM25(Lexical) + 0.2 * GraphHop(Kinematic)
              </p>
            </div>
          </div>
        </section>

        {/* 4. GROUNDED ASSISTANT */}
        <section className="flex flex-col gap-6">
          <div className="border-b border-[#DED8CC] pb-4">
            <span className="text-xs font-mono text-[#345548] uppercase tracking-wider">Layer 04</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E2925] pt-1">Grounded Family Assistant</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <p className="text-base text-[#6E756F] leading-relaxed">
              The assistant follows a 6-step loop: <strong>Reflect → Retrieve → Draft → Guard → Finalize → Cite</strong>. It is strictly constrained to cite stored family evidence, state when evidence conflicts, and issue explicit refusals when asked for unsupported claims or high-risk advice (medical, financial).
            </p>
            <div className="ky-card bg-[#FFFDF8] font-mono text-xs text-[#1E2925] flex flex-col gap-2">
              <span className="text-[#345548] font-bold">Guardrail Policy:</span>
              <ul className="list-disc pl-4 space-y-1 text-[#6E756F]">
                <li>Zero hallucination tolerance for unbacked claims</li>
                <li>Explicit refusal on medical & financial queries</li>
                <li>Preservation of date uncertainties and conflicting accounts</li>
              </ul>
            </div>
          </div>
        </section>

        {/* RECRUITER SIGNAL SECTION */}
        <section id="open-source" className="bg-[#FFFDF8] p-8 md:p-12 rounded-3xl border border-[#DED8CC] flex flex-col gap-8">
          <div className="border-b border-[#DED8CC] pb-4">
            <span className="text-xs font-mono text-[#B85C3C] uppercase tracking-wider">Engineering Signals</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E2925] pt-1">Architectural Highlights</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-serif font-bold text-xl text-[#1E2925]">Full Pipeline Ownership</h3>
              <p className="text-sm text-[#6E756F] leading-relaxed">
                Demonstrates ingestion, extraction, normalization, indexing, retrieval, grounding and evaluation as one connected system.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-serif font-bold text-xl text-[#1E2925]">Durable Systems Thinking</h3>
              <p className="text-sm text-[#6E756F] leading-relaxed">
                Treats family data as a long-lived archive through validation, backups, migration support and integrity checks.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-serif font-bold text-xl text-[#1E2925]">Retrieval Trade-offs</h3>
              <p className="text-sm text-[#6E756F] leading-relaxed">
                Combines semantic search with relationship traversal rather than relying only on top-k vector similarity.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-serif font-bold text-xl text-[#1E2925]">Constraint-Driven Architecture</h3>
              <p className="text-sm text-[#6E756F] leading-relaxed">
                Supports local inference and open-source components so the core experience can run without a recurring model API bill.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
