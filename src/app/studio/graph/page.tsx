import { StudioNav } from "@/components/studio-nav";
import { readArchive } from "@/lib/archive-storage";

export default async function StudioGraphPage() {
  const { archive } = await readArchive();

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Graph Traversal</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Family Graph & Relationship Inspection
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Inspect nodes (people, places, memories, sources) and edges (spouse, parent-child, narrator) used in graph-aware retrieval.
            </p>
          </div>
        </div>

        {/* GRAPH VISUAL PREVIEW & NODE SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">People Nodes</span>
            <span className="text-3xl font-serif font-bold text-[#1E2925]">{archive.people.length}</span>
            <p className="text-xs text-[#345548]">Family entity vertices</p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">Story Vertices</span>
            <span className="text-3xl font-serif font-bold text-[#1E2925]">{archive.stories.length}</span>
            <p className="text-xs text-[#345548]">Narrative evidence nodes</p>
          </div>

          <div className="ky-card bg-[#FFFDF8] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#6E756F]">Relationship Edges</span>
            <span className="text-3xl font-serif font-bold text-[#1E2925]">
              {archive.people.reduce((acc, p) => acc + p.spouseIds.length + p.childIds.length + p.parentIds.length, 0)}
            </span>
            <p className="text-xs text-[#345548]">Direct kinematic edges</p>
          </div>
        </div>

        {/* GRAPH VISUALIZER SCHEMATIC */}
        <div className="ky-card bg-[#1E2925] text-[#FFFDF8] p-8 rounded-2xl flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#345548] pb-4">
            <h2 className="font-serif font-bold text-xl text-[#FFFDF8]">Graph Network Topology (2-Hop Expansion)</h2>
            <span className="text-xs font-mono text-[#C99A3D]">GraphRAG Schema v1.0</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
            {archive.people.map((person) => {
              const spouse = archive.people.find((p) => person.spouseIds.includes(p.id));
              const stories = archive.stories.filter((s) => s.personId === person.id);

              return (
                <div key={person.id} className="bg-[#345548]/40 border border-[#345548] p-4 rounded-xl flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#C99A3D]"></span>
                    <h3 className="font-serif font-bold text-base text-[#FFFDF8]">{person.givenName} {person.familyName}</h3>
                  </div>
                  <div className="text-xs text-[#A8B7A5] font-mono flex flex-col gap-1">
                    <span>Role: {person.relationshipToYou}</span>
                    <span>Spouse: {spouse ? `${spouse.givenName}` : "None"}</span>
                    <span>Stories: {stories.length} connected</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACCESSIBLE TABLE ALTERNATIVE */}
        <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
          <h2 className="font-serif font-bold text-xl text-[#1E2925]">Accessible Relationship Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[#1E2925]">
              <thead className="bg-[#F6F0E5] text-xs uppercase font-mono text-[#345548]">
                <tr>
                  <th className="p-3 border-b border-[#DED8CC]">Person</th>
                  <th className="p-3 border-b border-[#DED8CC]">Relationship</th>
                  <th className="p-3 border-b border-[#DED8CC]">Parents</th>
                  <th className="p-3 border-b border-[#DED8CC]">Spouse</th>
                  <th className="p-3 border-b border-[#DED8CC]">Children</th>
                  <th className="p-3 border-b border-[#DED8CC]">Connected Stories</th>
                </tr>
              </thead>
              <tbody>
                {archive.people.map((p) => {
                  const parents = archive.people.filter((parent) => p.parentIds.includes(parent.id));
                  const spouse = archive.people.filter((sp) => p.spouseIds.includes(sp.id));
                  const children = archive.people.filter((c) => p.childIds.includes(c.id));
                  const stories = archive.stories.filter((s) => s.personId === p.id);

                  return (
                    <tr key={p.id} className="border-b border-[#DED8CC]/60 hover:bg-[#F6F0E5]/50">
                      <td className="p-3 font-semibold">{p.givenName} {p.familyName}</td>
                      <td className="p-3 text-xs text-[#345548] font-mono">{p.relationshipToYou}</td>
                      <td className="p-3 text-xs">{parents.map((par) => par.givenName).join(", ") || "—"}</td>
                      <td className="p-3 text-xs">{spouse.map((s) => s.givenName).join(", ") || "—"}</td>
                      <td className="p-3 text-xs">{children.map((c) => c.givenName).join(", ") || "—"}</td>
                      <td className="p-3 text-xs font-mono">{stories.length} stories</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
