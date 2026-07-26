"use client";

import { useCallback, useEffect, useState } from "react";

import { AdvisorEvalSuiteResponse } from "@/lib/advisor-eval-types";

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string; details?: string };
    return [data.error, data.details].filter(Boolean).join(" ");
  } catch {
    return `Request failed with status ${response.status}`;
  }
}

export function EvalDashboard() {
  const [result, setResult] = useState<AdvisorEvalSuiteResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const runEvals = useCallback(async () => {
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/evals/advisor", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as AdvisorEvalSuiteResponse;
      setResult(data);
      setMessage(
        `${data.passed}/${data.total} advisor evals passed using ${data.runner}.`
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to run advisor evals.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void runEvals();
  }, [runEvals]);

  return (
    <section id="evals" className="ky-card ky-eval-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Eval dashboard</p>
          <h3>Show recruiters that the agent is tested, not just styled.</h3>
        </div>
        <span className="ky-data-pill">
          {result ? `${result.passed}/${result.total} passing` : "Awaiting run"}
        </span>
      </div>

      <p className="ky-ingest-intro">
        These fixture checks verify refusal behavior, citation coverage, and
        retrieval-term grounding. The same app that looks polished also exposes
        its quality gates.
      </p>

      <div className="ky-note-band ky-eval-band">
        <div>
          <p className="ky-kicker">Trace</p>
          <h3>{result ? result.runner : "Running local advisor suite"}</h3>
        </div>
        <div className="ky-actions">
          <button type="button" onClick={() => void runEvals()} disabled={busy}>
            {busy ? "Running evals..." : "Re-run evals"}
          </button>
        </div>
      </div>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      {result ? (
        <>
          <div className="ky-eval-summary-grid">
            <article className="ky-list-card">
              <p className="ky-kicker">Pass rate</p>
              <h4>{Math.round((result.passed / Math.max(result.total, 1)) * 100)}%</h4>
              <p>{result.passed} passing checks across grounded advisor fixtures.</p>
            </article>
            <article className="ky-list-card">
              <p className="ky-kicker">Fixture</p>
              <h4>{result.fixture}</h4>
              <p>Repeatable local archive cases keep the demo trustworthy.</p>
            </article>
            <article className="ky-list-card">
              <p className="ky-kicker">Last run</p>
              <h4>{new Date(result.ranAt).toLocaleString("en-IN")}</h4>
              <p>Visible regressions are more convincing than hidden notebooks.</p>
            </article>
          </div>

          <div className="ky-story-list">
            {result.results.map((entry) => (
              <article key={entry.name} className="ky-story-card">
                <div className="ky-list-top">
                  <div>
                    <h4>{entry.name}</h4>
                    <p>
                      mode {entry.mode} | confidence {entry.confidence} | citations{" "}
                      {entry.citations}
                    </p>
                  </div>
                  <span className={entry.passed ? "ky-pill-good" : "ky-pill-warn"}>
                    {entry.passed ? "passed" : "failed"}
                  </span>
                </div>

                <div className="ky-chip-grid">
                  {entry.checks.map((check) => (
                    <span
                      key={`${entry.name}-${check.name}`}
                      className={check.passed ? "ky-pill-good" : "ky-pill-warn"}
                    >
                      {check.name}
                    </span>
                  ))}
                  {entry.guardrails.map((guardrail) => (
                    <span key={`${entry.name}-${guardrail}`} className="ky-data-pill">
                      guard:{guardrail}
                    </span>
                  ))}
                  {entry.retrievalTerms.map((term) => (
                    <span key={`${entry.name}-${term}`} className="ky-data-pill">
                      {term}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
