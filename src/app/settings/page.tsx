import { ArchiveNav } from "@/components/archive-nav";
import { listBackups, readArchive } from "@/lib/archive-storage";
import Link from "next/link";

export default async function SettingsPage() {
  const { archive, integrity, integrityCheckPassed } = await readArchive();
  const backups = await listBackups();

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <ArchiveNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Archive Operations</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Settings, Backups & Privacy
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Manage local archive snapshots, JSON/CSV exports, integrity checks, and local model connections.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* INTEGRITY & EXPORT */}
          <div className="flex flex-col gap-6">
            <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
              <h2 className="font-serif font-bold text-xl text-[#1E2925]">Archive Integrity & Export</h2>

              <div className="flex items-center justify-between text-xs bg-[#F6F0E5] p-3 rounded-lg border border-[#DED8CC]">
                <span>SHA-256 Hash Verification:</span>
                <span className={`font-mono font-bold ${integrityCheckPassed ? "text-[#3F725A]" : "text-[#A4473D]"}`}>
                  {integrityCheckPassed ? "PASSED ✓" : "FAILED ✗"}
                </span>
              </div>

              <div className="text-xs text-[#6E756F] font-mono break-all bg-[#EFE9DC] p-3 rounded-lg">
                Hash: {integrity?.archiveHash || "Computed in-memory"}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a href="/api/archive/export?format=json" download="family-archive.json" className="ky-btn-primary text-xs flex-1 text-center py-2.5">
                  Export JSON Archive
                </a>
                <a href="/api/archive/export?format=csv" download="family-archive.csv" className="ky-btn-secondary text-xs flex-1 text-center py-2.5">
                  Export CSV Spreadsheet
                </a>
              </div>
            </div>

            {/* PRIVACY PRINCIPLES */}
            <div className="ky-card bg-[#FFFDF8] flex flex-col gap-3">
              <h2 className="font-serif font-bold text-xl text-[#1E2925]">Privacy & Portability</h2>
              <p className="text-xs text-[#6E756F] leading-relaxed">
                Your family archive is stored locally or in your browser memory. We never sell family data or use private recordings to train public AI models.
              </p>
              <div className="text-xs text-[#345548] font-medium pt-1">
                ✓ Open JSON Format · Portable Anytime
              </div>
            </div>
          </div>

          {/* BACKUPS & RESTORE */}
          <div className="flex flex-col gap-6">
            <div className="ky-card bg-[#FFFDF8] flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-xl text-[#1E2925]">Backup Snapshots ({backups.length})</h2>
                <span className="text-xs font-mono text-[#345548]">Auto-pruned at 100</span>
              </div>

              {backups.length === 0 ? (
                <p className="text-xs text-[#6E756F] bg-[#F6F0E5] p-4 rounded-lg">
                  No disk snapshots found (Running in memory/serverless mode). Export JSON above to save your backup locally.
                </p>
              ) : (
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                  {backups.map((b) => (
                    <div key={b.fileName} className="text-xs font-mono flex items-center justify-between bg-[#F6F0E5] p-2.5 rounded border border-[#DED8CC]">
                      <span>{b.fileName}</span>
                      <span className="text-[#6E756F]">{(b.sizeBytes / 1024).toFixed(1)} KB</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LOCAL MODEL CONFIGURATION */}
            <div className="ky-card bg-[#1E2925] text-[#FFFDF8] flex flex-col gap-3">
              <h2 className="font-serif font-bold text-xl text-[#FFFDF8]">Local Model Configuration</h2>
              <p className="text-xs text-[#A8B7A5]">
                Configure local Ollama endpoint or FastAPI service URL for zero-cost local LLM execution.
              </p>
              <div className="text-xs font-mono bg-[#345548]/40 p-3 rounded border border-[#345548] text-[#C99A3D]">
                KY_AI_BACKEND_URL = {process.env.KY_AI_BACKEND_URL || "Not set (Sample/Hosted Mode)"}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
