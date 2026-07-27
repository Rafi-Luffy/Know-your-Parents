import { StudioNav } from "@/components/studio-nav";
import { readArchive } from "@/lib/archive-storage";
import { answerArchiveQuestion } from "@/lib/advisor";

interface StudioAdvisorPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function StudioAdvisorPage({ searchParams }: StudioAdvisorPageProps) {
  const { q } = await searchParams;
  const question = q?.trim() || "What values did my mother repeat during hard times?";

  const { archive } = await readArchive();
  const advisorResponse = await answerArchiveQuestion(archive, question);

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Agent Grounding</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Grounded Archive Assistant & Safety Guardrails
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Inspect grounded agent traces, refusal checks, citation chains, and confidence scoring.
            </p>
          </div>
        </div>

        {/* QUESTION FORM */}
        <form method="GET" action="/studio/advisor" className="flex items-center gap-3">
          <input
            type="text"
            name="q"
            defaultValue={question}
            placeholder="Ask question to test agent grounding and refusal..."
            className="ky-input font-sans text-base flex-1"
          />
          <button type="submit" className="ky-btn-primary text-sm px-6">
            Ask Assistant
          </button>
        </form>

        {/* AGENT RESPONSE & TRACE DISPLAY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4 border border-[#DED8CC]">
              <div className="flex items-center justify-between border-b border-[#DED8CC] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Assistant Output</span>
                <span className={`text-xs font-mono font-semibold px-2.5 py-1 rounded ${advisorResponse.mode === "refusal" ? "bg-[#A4473D]/15 text-[#A4473D]" : "bg-[#3F725A]/15 text-[#3F725A]"}`}>
                  Mode: {advisorResponse.mode.toUpperCase()}
                </span>
              </div>

              <div className="text-base text-[#1E2925] leading-relaxed font-sans bg-[#F6F0E5] p-4 rounded-xl border border-[#DED8CC]">
                {advisorResponse.answer}
              </div>

              {/* CITATIONS */}
              {advisorResponse.citations.length > 0 && (
                <div className="flex flex-col gap-2 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#345548]">Citations & Evidence ({advisorResponse.citations.length})</span>
                  <div className="flex flex-col gap-2">
                    {advisorResponse.citations.map((c) => (
                      <div key={c.storyId} className="text-xs bg-[#EFE9DC] p-3 rounded-lg border border-[#DED8CC] flex flex-col gap-1">
                        <span className="font-bold text-[#1E2925]">{c.title} ({c.storyId})</span>
                        <p className="text-[#6E756F] italic">“{c.excerpt}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AGENT TRACE DETAILS */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="ky-card bg-[#1E2925] text-[#FFFDF8] flex flex-col gap-4">
              <span className="text-xs font-mono text-[#C99A3D] uppercase tracking-wider">Agent Execution Trace</span>

              <div className="flex flex-col gap-3 text-xs font-mono">
                <div className="flex justify-between border-b border-[#345548] pb-2">
                  <span className="text-[#A8B7A5]">Confidence Score:</span>
                  <span className="font-bold text-[#FFFDF8]">{advisorResponse.confidence}</span>
                </div>

                <div className="flex flex-col gap-1 border-b border-[#345548] pb-2">
                  <span className="text-[#A8B7A5]">Guardrails Triggered:</span>
                  <span className="text-[#FFFDF8] font-bold">
                    {advisorResponse.guardrails.length > 0 ? advisorResponse.guardrails.join(", ") : "None (Clean)"}
                  </span>
                </div>

                <div className="flex flex-col gap-1 border-b border-[#345548] pb-2">
                  <span className="text-[#A8B7A5]">Retrieval Terms Extracted:</span>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {advisorResponse.retrievalTerms.map((t) => (
                      <span key={t} className="bg-[#345548] text-[#FFFDF8] px-2 py-0.5 rounded text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-1 text-[11px] text-[#A8B7A5]">
                  <span>LLM Execution: Local Ollama / Template</span>
                  <span>Zero-Hallucination Safe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
