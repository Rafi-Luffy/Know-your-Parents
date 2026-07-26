import { FamilyArchive, Person } from "@/lib/archive-types";
import { GraphEdge, GraphNode, GraphResponse } from "@/lib/graph-types";

function getPersonLabel(person: Person): string {
  return person.preferredName?.trim() || `${person.givenName} ${person.familyName}`.trim();
}

function computeGenerationDepth(
  person: Person,
  peopleById: Map<string, Person>,
  visiting = new Set<string>()
): number {
  if (person.parentIds.length === 0) {
    return 0;
  }

  if (visiting.has(person.id)) {
    return 0;
  }

  visiting.add(person.id);
  const parentDepths = person.parentIds
    .map((parentId) => peopleById.get(parentId))
    .filter((entry): entry is Person => Boolean(entry))
    .map((parent) => computeGenerationDepth(parent, peopleById, new Set(visiting)));

  return parentDepths.length > 0 ? Math.max(...parentDepths) + 1 : 0;
}

function uniqueEdges(edges: GraphEdge[]): GraphEdge[] {
  const seen = new Set<string>();
  return edges.filter((edge) => {
    if (seen.has(edge.id)) {
      return false;
    }
    seen.add(edge.id);
    return true;
  });
}

export function synthesizeGraph(archive: FamilyArchive): GraphResponse {
  const peopleById = new Map(archive.people.map((person) => [person.id, person]));

  const nodes: GraphNode[] = archive.people.map((person) => ({
    id: person.id,
    label: getPersonLabel(person),
    relationshipToYou: person.relationshipToYou,
    generationDepth: computeGenerationDepth(person, peopleById),
    storyCount: person.storyIds.length,
    isLiving: person.isLiving,
  }));

  const edges: GraphEdge[] = archive.people.flatMap((person) => [
    ...person.parentIds.map((parentId) => ({
      id: `parent-${parentId}-${person.id}`,
      source: parentId,
      target: person.id,
      type: "parent" as const,
    })),
    ...person.spouseIds.map((spouseId) => ({
      id: `spouse-${[person.id, spouseId].sort().join("-")}`,
      source: person.id,
      target: spouseId,
      type: "spouse" as const,
    })),
    ...person.childIds.map((childId) => ({
      id: `child-${person.id}-${childId}`,
      source: person.id,
      target: childId,
      type: "child" as const,
    })),
  ]);

  return {
    nodes: nodes.sort((a, b) => a.generationDepth - b.generationDepth || a.label.localeCompare(b.label)),
    edges: uniqueEdges(edges),
  };
}
