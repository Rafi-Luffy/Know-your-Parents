import { StudioNav } from "@/components/studio-nav";
import { readArchive } from "@/lib/archive-storage";
import { IngestionLabWrapper } from "@/components/ingestion-lab-wrapper";

export default async function StudioIngestionPage() {
  const { archive } = await readArchive();

  return (
    <div className="min-h-screen bg-[#F6F0E5] flex flex-col">
      <StudioNav />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DED8CC] pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#345548]">Ingestion Pipeline</span>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#1E2925] pt-1">
              Multimodal File Processing & OCR
            </h1>
            <p className="text-sm text-[#6E756F] pt-1">
              Upload audio, documents, scans, or text to inspect transcription, OCR text extraction, chunking, and metadata normalization.
            </p>
          </div>
        </div>

        <IngestionLabWrapper people={archive.people} />
      </main>
    </div>
  );
}
