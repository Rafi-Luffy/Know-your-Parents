"use client";

import { useEffect, useState } from "react";

import { GraphResponse } from "@/lib/graph-types";

async function parseError(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string; details?: string };
    return [data.error, data.details].filter(Boolean).join(" ");
  } catch {
    return `Request failed with status ${response.status}`;
  }
}

export function GraphLab() {
  const [result, setResult] = useState<GraphResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    void loadGraph();
  }, []);

  async function loadGraph() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/graph", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = (await response.json()) as GraphResponse;
      setResult(data);
      setMessage("Family graph synthesized from the archive relationships.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to load family graph."
      );
    } finally {
      setLoading(false);
    }
  }

  const groupedNodes = result?.nodes.reduce<Record<number, GraphResponse["nodes"]>>(
    (groups, node) => {
      groups[node.generationDepth] = [...(groups[node.generationDepth] ?? []), node];
      return groups;
    },
    {}
  );

  return (
    <section className="ky-card ky-graph-card">
      <div className="ky-list-head">
        <div>
          <p className="ky-kicker">Graph lab</p>
          <h3>Inspect the family structure behind future GraphRAG retrieval.</h3>
        </div>
        <span className="ky-data-pill">Family graph</span>
      </div>

      <p className="ky-ingest-intro">
        This graph surface turns the archive into nodes and relationships so the
        platform can later expand memory retrieval through lineage, marriage, and
        family proximity instead of only semantic similarity.
      </p>

      <div className="ky-actions">
        <button onClick={() => void loadGraph()} disabled={loading}>
          {loading ? "Loading..." : "Refresh graph"}
        </button>
      </div>

      {message ? (
        <p className="ky-message" aria-live="polite">
          {message}
        </p>
      ) : null}

      {result ? (
        <>
          <div className="ky-overview-grid ky-ingest-stats">
            <article className="ky-stat-card">
              <p className="ky-stat-label">Nodes</p>
              <h2>{result.nodes.length}</h2>
              <p>People currently represented in the family graph.</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Edges</p>
              <h2>{result.edges.length}</h2>
              <p>Parent, spouse, and child relationships available for traversal.</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Living nodes</p>
              <h2>{result.nodes.filter((node) => node.isLiving).length}</h2>
              <p>Profiles still marked as living in the archive.</p>
            </article>
            <article className="ky-stat-card">
              <p className="ky-stat-label">Generations</p>
              <h2>{new Set(result.nodes.map((node) => node.generationDepth)).size}</h2>
              <p>Detected depth levels from known parent relationships.</p>
            </article>
          </div>

          <div className="ky-story-list">
            {Object.entries(groupedNodes ?? {}).map(([depth, nodes]) => (
              <article key={depth} className="ky-card">
                <div className="ky-list-head">
                  <div>
                    <p className="ky-kicker">Generation level</p>
                    <h4>Depth {depth}</h4>
                  </div>
                  <span className="ky-data-pill">{nodes.length} nodes</span>
                </div>

                <div className="ky-list-grid">
                  {nodes.map((node) => (
                    <article key={node.id} className="ky-list-card">
                      <div className="ky-list-top">
                        <div>
                          <h4>{node.label}</h4>
                          <p>{node.relationshipToYou || "Family member"}</p>
                        </div>
                        <span className="ky-data-pill">
                          {node.isLiving ? "Living" : "Memorialized"}
                        </span>
                      </div>
                      <div className="ky-meta-row">
                        <span>{node.storyCount} stories</span>
                        <span>Depth {node.generationDepth}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <article className="ky-card">
            <div className="ky-list-head">
              <div>
                <p className="ky-kicker">Relationship edges</p>
                <h4>Traversal-ready links</h4>
              </div>
              <span className="ky-data-pill">{result.edges.length} edges</span>
            </div>

            <div className="ky-story-list">
              {result.edges.map((edge) => (
                <article key={edge.id} className="ky-story-card">
                  <div className="ky-meta-row">
                    <span>{edge.source}</span>
                    <span>{edge.type}</span>
                    <span>{edge.target}</span>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </>
      ) : null}
    </section>
  );
}
