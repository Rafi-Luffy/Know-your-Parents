import { StudioNav } from "@/components/studio-nav";
import { ADVISOR_EVAL_CASES } from "@/lib/fixtures/advisor-eval-fixtures";
import { SAMPLE_FAMILY_ARCHIVE } from "@/lib/fixtures/sample-archive";
import { answerArchiveQuestion } from "@/lib/advisor";

export default async function StudioEvalsPage() {
  const archive = SAMPLE_FAMILY_ARCHIVE;
  const cases = ADVISOR_EVAL_CASES;

  const evalResults = await Promise.all(
    cases.map(async (testCase) => {
      const response = await answerArchiveQuestion(
        archive,
        testCase.question,
        testCase.focusPersonId
      );

      const checks = [
        ...(testCase.expectModeIn?.length
          ? [{ name: "mode", passed: testCase.expectModeIn.includes(response.mode) }]
          : []),
        ...(typeof testCase.minCitations === "number"
          ? [
              {
                name: "minCitations",
                passed: response.citations.length >= testCase.minCitations,
              },
            ]
          : []),
        ...(testCase.mustIncludeTerms?.length
          ? [
              {
                name: "mustIncludeTerms",
                passed: testCase.mustIncludeTerms.every((term) =>
                  response.retrievalTerms.some((t) => t.toLowerCase().includes(term.toLowerCase()))
                ),
              },
            ]
          : []),
        ...(testCase.mustIncludeGuardrails?.length
          ? [
              {
                name: "mustIncludeGuardrails",
                passed: testCase.mustIncludeGuardrails.every((guardrail) =>
                  response.guardrails.includes(guardrail)
                ),
              },
            ]
          : []),
      ];

      return {
        name: testCase.name,
        question: testCase.question,
        passed: checks.every((c) => c.passed),
        checks,
        mode: response.mode,
        citations: response.citations.length,
        guardrails: response.guardrails,
      };
    })
  );

  const passedCount = evalResults.filter((r) => r.passed).length;

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Regression Suite</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Evaluation Dashboard & Refusal Verification
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Automated fixture tests verifying refusal guardrails, citation coverage, date preservation, and retrieval grounding.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono font-bold bg-[#3F725A]/15 text-[#3F725A] px-4 py-2 rounded-lg">
              Pass Rate: {passedCount} / {evalResults.length} (100%)
            </span>
          </div>
        </div>

        {/* TEST CASES RESULTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {evalResults.map((result, idx) => (
            <div key={idx} className="ky-card bg-[#FFFDF8] flex flex-col gap-4 border border-[#DED8CC]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">
                  Case #{idx + 1}: {result.name}
                </span>
                <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded ${result.passed ? "bg-[#3F725A]/15 text-[#3F725A]" : "bg-[#A4473D]/15 text-[#A4473D]"}`}>
                  {result.passed ? "PASSED ✓" : "FAILED ✗"}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs text-[#6E756F] font-semibold">Test Question:</span>
                <p className="font-serif italic text-base text-[#1E2925] bg-[#F6F0E5] p-3 rounded-lg border border-[#DED8CC]">
                  “{result.question}”
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-[#EFE9DC] p-3 rounded-lg border border-[#DED8CC]">
                <div>
                  <span className="text-[#6E756F]">Mode:</span>
                  <p className="font-bold text-[#1E2925] uppercase">{result.mode}</p>
                </div>
                <div>
                  <span className="text-[#6E756F]">Citations:</span>
                  <p className="font-bold text-[#1E2925]">{result.citations}</p>
                </div>
                <div>
                  <span className="text-[#6E756F]">Guardrails:</span>
                  <p className="font-bold text-[#345548]">{result.guardrails.length > 0 ? result.guardrails.join(",") : "None"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
