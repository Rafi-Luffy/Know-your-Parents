import Link from "next/link";
import { StudioNav } from "@/components/studio-nav";

export default function StudioHomePage() {
  const isHosted = process.env.VERCEL || process.env.NODE_ENV === "production";

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        {/* DEV WARNING BANNER */}
        <div className="p-4 bg-[#B85C3C]/10 border border-[#B85C3C]/30 rounded-xl text-[#B85C3C] text-sm flex items-start gap-3">
          <span className="text-lg">⚠️</span>
          <div>
            <p className="font-bold">Developer & Recruiter Workspace</p>
            <p className="text-xs text-[#1E2925] pt-0.5">
              AI Studio exposes experimental processing, graph traversal, vector scoring, and evaluation tools. It is intended for developers and technical evaluators.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">AI Engineering Labs</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              System Architecture & Pipeline Status
            </h1>
          </div>
          <Link href="/architecture" className="ky-btn-primary text-sm">
            Read Architecture Case Study
          </Link>
        </div>

        {/* SYSTEM STATUS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Archive Storage",
              status: "Ready",
              badgeClass: "bg-[#3F725A]/15 text-[#3F725A]",
              desc: "JSON schema validated with sha256 integrity checks."
            },
            {
              title: "Local Ollama LLM",
              status: isHosted ? "Sample mode" : "Running locally",
              badgeClass: isHosted ? "bg-[#C99A3D]/15 text-[#C99A3D]" : "bg-[#3F725A]/15 text-[#3F725A]",
              desc: isHosted ? "Using bundled template responses in hosted demo." : "Connected to local Ollama Qwen service."
            },
            {
              title: "Whisper Audio STT",
              status: isHosted ? "Sample mode" : "Running locally",
              badgeClass: isHosted ? "bg-[#C99A3D]/15 text-[#C99A3D]" : "bg-[#3F725A]/15 text-[#3F725A]",
              desc: isHosted ? "Hosted demo uses mock transcript generation." : "faster-whisper local audio pipeline."
            },
            {
              title: "PaddleOCR Engine",
              status: isHosted ? "Sample mode" : "Running locally",
              badgeClass: isHosted ? "bg-[#C99A3D]/15 text-[#C99A3D]" : "bg-[#3F725A]/15 text-[#3F725A]",
              desc: isHosted ? "Hosted demo uses sample text extraction." : "Local OCR pipeline for scanned recipes."
            },
            {
              title: "Vector Storage",
              status: "Ready",
              badgeClass: "bg-[#3F725A]/15 text-[#3F725A]",
              desc: "ChromaDB / Memory cache semantic embeddings."
            },
            {
              title: "Family Graph",
              status: "Ready",
              badgeClass: "bg-[#3F725A]/15 text-[#3F725A]",
              desc: "In-memory 2-hop relationship graph traversal."
            },
            {
              title: "Refusal Guardrails",
              status: "Active",
              badgeClass: "bg-[#3F725A]/15 text-[#3F725A]",
              desc: "Medical advice & unsupported family claim refusals."
            },
            {
              title: "Evaluation Suite",
              status: "Ready",
              badgeClass: "bg-[#3F725A]/15 text-[#3F725A]",
              desc: "Fixture-driven regression suite (6 test cases)."
            }
          ].map((item, idx) => (
            <div key={idx} className="ky-card bg-[#FFFDF8] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-[#1E2925]">{item.title}</h3>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.badgeClass}`}>
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-[#6E756F] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* LAB MODULE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <Link href="/studio/ingestion" className="ky-card bg-[#FFFDF8] hover:border-[#345548] flex flex-col gap-3 transition-colors">
            <span className="text-xl">📥</span>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Ingestion Studio</h3>
            <p className="text-xs text-[#6E756F]">
              Inspect raw file uploads, speech-to-text, OCR, chunking, and metadata normalization traces.
            </p>
          </Link>

          <Link href="/studio/graph" className="ky-card bg-[#FFFDF8] hover:border-[#345548] flex flex-col gap-3 transition-colors">
            <span className="text-xl">🕸️</span>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Family Graph Studio</h3>
            <p className="text-xs text-[#6E756F]">
              Traverse people nodes, relationship edges, media provenance, and 2-hop graph expansions.
            </p>
          </Link>

          <Link href="/studio/retrieval" className="ky-card bg-[#FFFDF8] hover:border-[#345548] flex flex-col gap-3 transition-colors">
            <span className="text-xl">⚡</span>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Hybrid Retrieval Studio</h3>
            <p className="text-xs text-[#6E756F]">
              Break down semantic similarity scores, lexical BM25 matching, and relationship reranking weights.
            </p>
          </Link>

          <Link href="/studio/advisor" className="ky-card bg-[#FFFDF8] hover:border-[#345548] flex flex-col gap-3 transition-colors">
            <span className="text-xl">🛡️</span>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Archive Assistant Studio</h3>
            <p className="text-xs text-[#6E756F]">
              Test grounded archive responses, inspect citation chains, and verify refusal guardrails.
            </p>
          </Link>

          <Link href="/studio/evals" className="ky-card bg-[#FFFDF8] hover:border-[#345548] flex flex-col gap-3 transition-colors">
            <span className="text-xl">🧪</span>
            <h3 className="font-serif font-bold text-xl text-[#1E2925]">Evaluation Dashboard</h3>
            <p className="text-xs text-[#6E756F]">
              Run fixture-based regression tests, citation coverage audits, and refusal verification checks.
            </p>
          </Link>

          <Link href="/architecture" className="ky-card bg-[#345548] text-[#FFFDF8] flex flex-col gap-3">
            <span className="text-xl">📜</span>
            <h3 className="font-serif font-bold text-xl text-[#FFFDF8]">Architecture Case Study</h3>
            <p className="text-xs text-[#A8B7A5]">
              Recruiter-facing architectural documentation detailing system design decisions and trade-offs.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
