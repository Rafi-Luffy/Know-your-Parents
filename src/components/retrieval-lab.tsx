"use client";

import { FormEvent, useMemo, useState } from "react";

import { Person } from "@/lib/archive-types";
import { RetrievalResponse } from "@/lib/retrieval-types";

type RetrievalLabProps = {
  people: Person[];
};

type Draft = {
  question: string;
  focusPersonId: string;
};

function getPersonLabel(person: Person): string {
  return person.preferredName?.trim() || `${person.givenName} ${person.familyName}`.trim();
}

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string; details?: string };
    return [data.error, data.details].filter(Boolean).join(" ");
  } catch {
    return `Request failed with status ${response.status}`;
  }
}

export function RetrievalLab({ people }: RetrievalLabProps) {
  const [draft, setDraft] = useState<Draft>({
    question: "",
    focusPersonId: people[0]?.id ?? "",
  });
  const [result, setResult] = useState<RetrievalResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const sortedPeople = useMemo(
    () =>
      [...people].sort((a, b) =>
        getPersonLabel(a).toLowerCase().localeCompare(getPersonLabel(b).toLowerCase())
      ),
    [people]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.question.trim()) {
      setMessage("Ask a memory question first.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/retrieval/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: draft.question,
          focusPersonId: draft.focusPersonId || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as RetrievalResponse;
      setResult(data);
      setMessage(
        data.matches.length > 0
          ? "Retrieval results are ranked below with match reasoning."
          : "No ranked memories yet. Add more stories or rephrase the question."
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to run retrieval query."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ky-card ky-retrieval-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Retrieval lab</p>
          <h3>Inspect how a memory engine could answer family questions.</h3>
        </div>
        <span className="ky-data-pill">Graph-aware ranking</span>
      </div>

      <p className="ky-ingest-intro">
        This is now a hybrid retrieval surface. It combines local embeddings,
        lexical overlap, and graph expansion through family relationships so the
        ranking can move beyond plain keyword matching.
      </p>

      <form className="ky-ingest-form" onSubmit={onSubmit}>
        <label>
          Memory question
          <textarea
            value={draft.question}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                question: event.target.value,
              }))
            }
            placeholder="What sacrifices did my grandfather make after marriage?"
          />
        </label>

        <div className="ky-row">
          <label>
            Focus person
            <select
              value={draft.focusPersonId}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  focusPersonId: event.target.value,
                }))
              }
            >
              <option value="">No focus person</option>
              {sortedPeople.map((person) => (
                <option key={person.id} value={person.id}>
                  {getPersonLabel(person)}
                </option>
              ))}
            </select>
          </label>

          <div className="ky-query-note">
            <p className="ky-kicker">How ranking works</p>
            <p>
              Scores combine vector similarity, lexical overlap, and one-hop or
              two-hop family relationship expansion.
            </p>
          </div>
        </div>

        <div className="ky-actions">
          <button type="submit" disabled={busy}>
            {busy ? "Searching..." : "Run retrieval query"}
          </button>
        </div>
      </form>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      {result ? (
        <div className="ky-ingest-preview">
          <article className="ky-card">
            <p className="ky-kicker">Query tokens</p>
            <h4>{result.focusPersonName || "Archive-wide retrieval"}</h4>
            <p>{result.strategy || "hybrid retrieval"}</p>
            <div className="ky-chip-grid">
              {result.queryTerms.length > 0 ? (
                result.queryTerms.map((term) => (
                  <span key={term} className="ky-data-pill">
                    {term}
                  </span>
                ))
              ) : (
                <span className="ky-data-pill">No strong terms extracted</span>
              )}
              {(result.expandedPersonIds ?? []).map((personId) => (
                <span key={personId} className="ky-data-pill">
                  graph:{personId}
                </span>
              ))}
            </div>
          </article>

          <div className="ky-story-list">
            {result.matches.map((match) => (
              <article key={match.storyId} className="ky-story-card">
                <div className="ky-list-top">
                  <div>
                    <h4>{match.title}</h4>
                    <p>{match.personName}</p>
                  </div>
                  <span className="ky-data-pill">Score {match.score}</span>
                </div>
                <p>{match.excerpt}</p>
                <div className="ky-meta-row">
                  <span>lexical {match.lexicalScore ?? 0}</span>
                  <span>vector {match.vectorScore ?? 0}</span>
                  <span>graph {match.graphBoost ?? 0}</span>
                </div>
                <div className="ky-chip-grid">
                  {match.matchedTerms.map((term) => (
                    <span key={`${match.storyId}-${term}`} className="ky-data-pill">
                      {term}
                    </span>
                  ))}
                  {match.matchedTags.map((tag) => (
                    <span key={`${match.storyId}-${tag}`} className="ky-data-pill">
                      tag:{tag}
                    </span>
                  ))}
                  {match.strategy ? (
                    <span className="ky-data-pill">{match.strategy}</span>
                  ) : null}
                </div>
                <div className="ky-story-list">
                  {match.reasons.map((reason) => (
                    <article key={reason} className="ky-story-card">
                      <p>{reason}</p>
                    </article>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
