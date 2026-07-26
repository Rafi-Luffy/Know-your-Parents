import { readFile } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { answerArchiveQuestion } from "@/lib/advisor";
import { AdvisorEvalSuiteResponse } from "@/lib/advisor-eval-types";
import { FamilyArchive } from "@/lib/archive-types";
import { getBackendUrl } from "@/lib/backend-client";

export const runtime = "nodejs";

type EvalCase = {
  name: string;
  question: string;
  focusPersonId?: string;
  expectModeIn?: Array<"template" | "ollama" | "refusal">;
  minCitations?: number;
  mustIncludeTerms?: string[];
  mustIncludeGuardrails?: string[];
};

async function runLocalEvalSuite(): Promise<AdvisorEvalSuiteResponse> {
  const fixturePath = path.join(
    process.cwd(),
    "backend",
    "evals",
    "fixtures",
    "sample_archive.json"
  );
  const casesPath = path.join(process.cwd(), "backend", "evals", "advisor_cases.json");

  const archive = JSON.parse(await readFile(fixturePath, "utf8")) as FamilyArchive;
  const cases = JSON.parse(await readFile(casesPath, "utf8")) as EvalCase[];

  const results = await Promise.all(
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
                  response.retrievalTerms.includes(term)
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
        passed: checks.every((check) => check.passed),
        checks,
        mode: response.mode,
        confidence: response.confidence,
        citations: response.citations.length,
        guardrails: response.guardrails,
        retrievalTerms: response.retrievalTerms,
      };
    })
  );

  const passed = results.filter((result) => result.passed).length;

  return {
    passed,
    total: results.length,
    results,
    runner: "nextjs-local",
    fixture: "sample_archive.json",
    ranAt: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const backendUrl = getBackendUrl();
    if (backendUrl) {
      const response = await fetch(`${backendUrl}/evals/advisor`, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Backend request failed with status ${response.status}`);
      }

      return NextResponse.json((await response.json()) as AdvisorEvalSuiteResponse, {
        status: 200,
      });
    }

    return NextResponse.json(await runLocalEvalSuite(), { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to run advisor evaluations.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
