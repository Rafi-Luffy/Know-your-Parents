"use client";

import { FormEvent, useMemo, useState } from "react";

import { Person } from "@/lib/archive-types";
import { AdvisorMessage, AdvisorResponse } from "@/lib/advisor-types";

type AdvisorLabProps = {
  people: Person[];
};

type Draft = {
  question: string;
  focusPersonId: string;
};

type AdvisorTurn = {
  id: string;
  question: string;
  response: AdvisorResponse;
};

function getPersonLabel(person: Person): string {
  return person.preferredName?.trim() || `${person.givenName} ${person.familyName}`.trim();
}

function createTurnId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string; details?: string };
    return [data.error, data.details].filter(Boolean).join(" ");
  } catch {
    return `Request failed with status ${response.status}`;
  }
}

export function AdvisorLab({ people }: AdvisorLabProps) {
  const [draft, setDraft] = useState<Draft>({
    question: "",
    focusPersonId: people[0]?.id ?? "",
  });
  const [messages, setMessages] = useState<AdvisorMessage[]>([]);
  const [turns, setTurns] = useState<AdvisorTurn[]>([]);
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
      setMessage("Ask a grounded family question first.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const history = [...messages, { role: "user", content: draft.question.trim() } satisfies AdvisorMessage];
      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: draft.question,
          focusPersonId: draft.focusPersonId || undefined,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as AdvisorResponse;
      setMessages([
        ...history,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
      setTurns((current) => [
        {
          id: createTurnId(),
          question: draft.question.trim(),
          response: data,
        },
        ...current,
      ]);
      setDraft((current) => ({ ...current, question: "" }));
      setMessage(
        data.mode === "refusal"
          ? "The advisor refused or narrowed the answer based on safety and evidence rules."
          : "The advisor answered using grounded archive evidence."
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to generate advisor response."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ky-card ky-advisor-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Advisor lab</p>
          <h3>Ask a family question and force the answer to stay grounded.</h3>
        </div>
        <span className="ky-data-pill">Guardrails active</span>
      </div>

      <p className="ky-ingest-intro">
        This advisor now runs as an explicit loop: reflect on the question,
        retrieve evidence, draft an answer, run guardrails, and then finalize.
        It now keeps multi-turn memory, visible traces, and recruiter-friendly
        evidence cards instead of acting like a one-shot demo.
      </p>

      <form className="ky-ingest-form" onSubmit={onSubmit}>
        <label>
          Question
          <textarea
            value={draft.question}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                question: event.target.value,
              }))
            }
            placeholder="What values did my mother repeat during hard times?"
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
            <p className="ky-kicker">Guardrails</p>
            <p>
              Refuses unsupported claims and high-risk advice domains. Uses local
              deterministic synthesis by default and Ollama when available.
            </p>
          </div>
        </div>

        <div className="ky-actions">
          <button type="submit" disabled={busy}>
            {busy ? "Generating answer..." : "Ask advisor"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setTurns([]);
              setMessage("Conversation cleared. Start a new grounded thread.");
            }}
            disabled={busy && turns.length === 0}
          >
            Clear thread
          </button>
        </div>
      </form>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      <div className="ky-advisor-layout">
        <div className="ky-chat-thread">
          <div className="ky-list-head">
            <div>
              <p className="ky-kicker">Thread memory</p>
              <h3>{messages.length > 0 ? `${messages.length} messages retained` : "Conversation starts empty"}</h3>
            </div>
            <span className="ky-data-pill">
              {turns.length > 0 ? `${turns.length} traced turns` : "No turns yet"}
            </span>
          </div>

          {messages.length > 0 ? (
            <div className="ky-chat-list">
              {messages.map((entry, index) => (
                <article
                  key={`${entry.role}-${index}-${entry.content.slice(0, 24)}`}
                  className={`ky-chat-bubble ${entry.role === "assistant" ? "is-assistant" : "is-user"}`}
                >
                  <p className="ky-kicker">{entry.role}</p>
                  <p className="ky-answer-block">{entry.content}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="ky-inline-empty">
              Ask about values, family migrations, sacrifices, rituals, or life lessons. The
              next answers will accumulate thread memory and re-use it.
            </p>
          )}
        </div>

        <div className="ky-ingest-preview">
          {turns.length > 0 ? (
            <>
              <article className="ky-card">
                <div className="ky-list-top">
                  <div>
                    <p className="ky-kicker">Latest answer</p>
                    <h4>
                      {turns[0].response.focusPersonName || "Archive-wide grounded answer"}
                    </h4>
                  </div>
                  <span className="ky-data-pill">
                    {turns[0].response.mode} | {turns[0].response.confidence}
                  </span>
                </div>
                <p>{turns[0].response.retrievalStrategy || "grounded advisor"}</p>
                <p className="ky-answer-block">{turns[0].response.answer}</p>
                <div className="ky-chip-grid">
                  {turns[0].response.retrievalTerms.map((term) => (
                    <span key={term} className="ky-data-pill">
                      {term}
                    </span>
                  ))}
                  {turns[0].response.guardrails.map((guardrail) => (
                    <span key={guardrail} className="ky-data-pill">
                      guard:{guardrail}
                    </span>
                  ))}
                </div>
              </article>

              <div className="ky-story-list">
                {(turns[0].response.stages ?? []).map((stage) => (
                  <article key={`${stage.stage}-${stage.summary}`} className="ky-story-card">
                    <div className="ky-list-top">
                      <div>
                        <h4>{stage.stage}</h4>
                        <p>{stage.status}</p>
                      </div>
                    </div>
                    <p>{stage.summary}</p>
                  </article>
                ))}
                {turns[0].response.citations.map((citation) => (
                  <article key={citation.storyId} className="ky-story-card">
                    <div className="ky-list-top">
                      <div>
                        <h4>{citation.title}</h4>
                        <p>{citation.personName}</p>
                      </div>
                      <span className="ky-data-pill">Score {citation.score}</span>
                    </div>
                    <p>{citation.excerpt}</p>
                  </article>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
