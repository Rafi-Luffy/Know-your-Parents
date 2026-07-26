"use client";

import { ChangeEvent, DragEvent, FormEvent, useMemo, useRef, useState } from "react";

import { Person, Story } from "@/lib/archive-types";
import {
  CommitIngestionResult,
  IngestionPreview,
  PreviewArchiveInput,
} from "@/lib/ingestion-types";

type IngestionLabProps = {
  people: Person[];
  onArchiveCommitted: (result: CommitIngestionResult) => void;
};

type Draft = {
  personId: string;
  title: string;
  narratorName: string;
  privacy: Story["privacy"];
};

const defaultDraft: Draft = {
  personId: "",
  title: "",
  narratorName: "",
  privacy: "family",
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

export function IngestionLab({ people, onArchiveCommitted }: IngestionLabProps) {
  const [draft, setDraft] = useState<Draft>({
    ...defaultDraft,
    personId: people[0]?.id ?? "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<IngestionPreview | null>(null);
  const [busy, setBusy] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [message, setMessage] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const sortedPeople = useMemo(
    () =>
      [...people].sort((a, b) =>
        getPersonLabel(a).toLowerCase().localeCompare(getPersonLabel(b).toLowerCase())
      ),
    [people]
  );

  function onSelectFile(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    setSelectedFile(nextFile);
    setPreview(null);
    setMessage("");
  }

  function onDropFile(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragActive(false);
    const nextFile = event.dataTransfer.files?.[0] ?? null;
    setSelectedFile(nextFile);
    setPreview(null);
    setMessage(nextFile ? "File dropped. Generate a preview to run the ingestion pipeline." : "");
  }

  async function onGeneratePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedFile) {
      setMessage("Choose a source file first.");
      return;
    }

    if (!draft.personId) {
      setMessage("Choose who this source belongs to.");
      return;
    }

    setBusy(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.set("file", selectedFile);
      formData.set("personId", draft.personId);
      formData.set("title", draft.title);
      formData.set("narratorName", draft.narratorName);
      formData.set("privacy", draft.privacy);

      const response = await fetch("/api/ingest/preview", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as { preview: IngestionPreview };
      setPreview(data.preview);
      setMessage("Preview ready. Review the extracted chunks before committing them into the archive.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to generate ingestion preview."
      );
    } finally {
      setBusy(false);
    }
  }

  async function onCommitPreview() {
    if (!preview) {
      return;
    }

    setCommitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/ingest/commit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          preview,
          personId: draft.personId,
          title: draft.title || undefined,
          narratorName: draft.narratorName || undefined,
          privacy: draft.privacy,
        } satisfies PreviewArchiveInput & { preview: IngestionPreview }),
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const result = (await response.json()) as CommitIngestionResult;
      onArchiveCommitted(result);
      setPreview(null);
      setSelectedFile(null);
      setDraft({
        ...defaultDraft,
        personId: draft.personId,
      });
      setMessage("Ingestion committed. A story, source, and media record were added to the archive.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to commit preview.");
    } finally {
      setCommitting(false);
    }
  }

  return (
    <section className="ky-card ky-ingest-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Ingestion lab</p>
          <h3>Upload a source and turn it into archive-ready memory.</h3>
        </div>
        <span className="ky-data-pill">Phase 2 live</span>
      </div>

      <p className="ky-ingest-intro">
        This replaces the old manual story-builder-first flow with a real upload
        dropzone. The pipeline stores the file, tries transcription or OCR through
        the backend, chunks the content, normalizes metadata, and then commits the
        result into the archive.
      </p>

      <form className="ky-ingest-form" onSubmit={onGeneratePreview}>
        <div className="ky-row">
          <label>
            Person
            <select
              value={draft.personId}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  personId: event.target.value,
                }))
              }
              required
            >
              <option value="">Choose a person</option>
              {sortedPeople.map((person) => (
                <option key={person.id} value={person.id}>
                  {getPersonLabel(person)}
                </option>
              ))}
            </select>
          </label>

          <label>
            Privacy
            <select
              value={draft.privacy}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  privacy: event.target.value as Story["privacy"],
                }))
              }
            >
              <option value="private">Private</option>
              <option value="family">Family</option>
              <option value="public">Public</option>
            </select>
          </label>
        </div>

        <div className="ky-row">
          <label>
            Story title override
            <input
              value={draft.title}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
              placeholder="Optional. Leave blank to use the extracted suggestion."
            />
          </label>

          <label>
            Narrator or source owner
            <input
              value={draft.narratorName}
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  narratorName: event.target.value,
                }))
              }
              placeholder="Optional narrator name"
            />
          </label>
        </div>

        <div
          className={`ky-upload-dropzone${dragActive ? " is-active" : ""}`}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragActive(false);
          }}
          onDrop={onDropFile}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
        >
          <strong>{selectedFile ? selectedFile.name : "Drop audio, PDF, image, or transcript here"}</strong>
          <p>Click to browse or drag a file into the ingestion pipeline.</p>
          <small>
            Backend-first support: text, markdown, JSON transcripts, SRT, VTT, PDF
            text, optional audio transcription via `faster-whisper`, and optional
            OCR when local tooling is installed.
          </small>
          <input
            ref={inputRef}
            type="file"
            accept=".txt,.md,.json,.srt,.vtt,.csv,.pdf,image/*,audio/*,video/*"
            onChange={onSelectFile}
            hidden
          />
        </div>

        <div className="ky-actions">
          <button type="submit" disabled={busy || people.length === 0}>
            {busy ? "Generating preview..." : "Generate preview"}
          </button>
        </div>
      </form>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      {preview ? (
        <div className="ky-ingest-preview">
          <div className="ky-overview-grid ky-ingest-stats">
            <article className="ky-stat-card">
              <p className="ky-stat-label">Modality</p>
              <h2>{preview.modality}</h2>
              <p>{preview.originalFileName}</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Text extracted</p>
              <h2>{preview.textLength}</h2>
              <p>Characters available for downstream chunking and retrieval.</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Chunks</p>
              <h2>{preview.chunks.length}</h2>
              <p>Local preview chunks ready for a future vector pipeline.</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Years found</p>
              <h2>{preview.inferredYears.length}</h2>
              <p>{preview.inferredYears.join(", ") || "No year anchors yet"}</p>
            </article>
          </div>

          <div className="ky-data-layout">
            <article className="ky-card">
              <p className="ky-kicker">Extraction summary</p>
              <h4>{preview.suggestedStoryTitle}</h4>
              <p className="ky-ingest-summary">{preview.summary}</p>
              <div className="ky-meta-row">
                <span>{preview.sourceTitle}</span>
                <span>{preview.mimeType}</span>
              </div>
              <div className="ky-meta-row">
                <span>{preview.extractionMethod || "local"}</span>
                <span>{preview.normalizationMethod || "heuristic"}</span>
              </div>
              <div className="ky-chip-grid">
                {preview.suggestedTags.length > 0 ? (
                  preview.suggestedTags.map((tag) => (
                    <span key={tag} className="ky-data-pill">
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="ky-data-pill">No tags inferred yet</span>
                )}
                {preview.suggestedPlaces?.map((place) => (
                  <span key={place} className="ky-data-pill">
                    place:{place}
                  </span>
                ))}
              </div>
            </article>

            <article className="ky-card">
              <p className="ky-kicker">Pipeline notes</p>
              <h4>Warnings and next upgrades</h4>
              <div className="ky-story-list">
                {(preview.warnings.length > 0
                  ? preview.warnings
                  : [
                      "No pipeline warnings. This source is ready to commit into the archive as a story, source citation, and media record.",
                    ]
                ).map((warning) => (
                  <article key={warning} className="ky-story-card">
                    <p>{warning}</p>
                  </article>
                ))}
                {(preview.processingStages ?? []).map((stage) => (
                  <article key={stage} className="ky-story-card">
                    <p>{stage}</p>
                  </article>
                ))}
              </div>
            </article>
          </div>

          <div className="ky-story-list">
            {preview.chunks.length > 0 ? (
              preview.chunks.map((chunk) => (
                <article key={chunk.index} className="ky-story-card">
                  <div className="ky-list-top">
                    <h4>Chunk {chunk.index + 1}</h4>
                    <span className="ky-data-pill">{chunk.characterCount} chars</span>
                  </div>
                  <p>{chunk.text}</p>
                </article>
              ))
            ) : (
              <article className="ky-story-card">
                <p>
                  No text chunks yet. The file is still stored, which is useful for the
                  next pipeline stage when transcription or OCR is connected.
                </p>
              </article>
            )}
          </div>

          <div className="ky-actions">
            <button onClick={onCommitPreview} disabled={committing}>
              {committing ? "Committing..." : "Commit to archive"}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
