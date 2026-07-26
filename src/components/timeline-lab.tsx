"use client";

import { FormEvent, useMemo, useState } from "react";

import { Person } from "@/lib/archive-types";
import { TimelineResponse } from "@/lib/timeline-types";

type TimelineLabProps = {
  people: Person[];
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

export function TimelineLab({ people }: TimelineLabProps) {
  const [focusPersonId, setFocusPersonId] = useState(people[0]?.id ?? "");
  const [result, setResult] = useState<TimelineResponse | null>(null);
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
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/timeline", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          focusPersonId: focusPersonId || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as TimelineResponse;
      setResult(data);
      setMessage(
        data.events.length > 0
          ? "Timeline synthesized from archive stories and temporal anchors."
          : "No timeline anchors found yet. Add richer story text to improve extraction."
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to synthesize timeline."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ky-card ky-timeline-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Timeline lab</p>
          <h3>Turn messy memories into a structured life sequence.</h3>
        </div>
        <span className="ky-data-pill">Temporal extraction</span>
      </div>

      <p className="ky-ingest-intro">
        This lab now tries local model normalization first, then falls back to
        heuristic extraction. It turns story text into timeline-ready dates,
        place hints, and relative life events.
      </p>

      <form className="ky-ingest-form" onSubmit={onSubmit}>
        <div className="ky-row">
          <label>
            Focus person
            <select
              value={focusPersonId}
              onChange={(event) => setFocusPersonId(event.target.value)}
            >
              <option value="">Whole archive</option>
              {sortedPeople.map((person) => (
                <option key={person.id} value={person.id}>
                  {getPersonLabel(person)}
                </option>
              ))}
            </select>
          </label>

          <div className="ky-query-note">
            <p className="ky-kicker">Extraction rules</p>
            <p>
              Uses explicit years first, then age phrases like &quot;when I was 10&quot;,
              then relative anchors like &quot;after marriage&quot;, with capture date as a fallback.
            </p>
          </div>
        </div>

        <div className="ky-actions">
          <button type="submit" disabled={busy}>
            {busy ? "Synthesizing..." : "Build timeline"}
          </button>
        </div>
      </form>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      {result ? (
        <div className="ky-story-list">
          {result.events.map((event) => (
            <article key={event.id} className="ky-story-card">
              <div className="ky-list-top">
                <div>
                  <h4>{event.title}</h4>
                  <p>
                    {event.personName} | {event.approximateDate}
                  </p>
                </div>
                <span className="ky-data-pill">{event.confidence}</span>
              </div>
              <div className="ky-meta-row">
                <span>{event.normalizedDate || "No canonical date"}</span>
                <span>{event.normalizationMethod || "unknown"}</span>
              </div>
              <p>{event.evidence}</p>
              <div className="ky-meta-row">
                <span>{event.place || "Place unknown"}</span>
                <span>From: {event.sourceStoryTitle}</span>
              </div>
              <div className="ky-chip-grid">
                {event.tags.map((tag) => (
                  <span key={`${event.id}-${tag}`} className="ky-data-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
