# Know Your Parents

`Know Your Parents` is a local-first, zero-cost family story archive and open-source AI engineering system built with Next.js 16 and Python FastAPI.

It serves a dual purpose:
1. **A Warm, Timeless Family Archive**: A durable, offline-first digital legacy platform for preserving audio, images, documents, family relationships, timelines, and oral histories.
2. **An Open-Source AI Engineering Case Study**: A production-grade portfolio application showcasing multimodal ingestion (transcription, OCR, chunking), hybrid retrieval (keyword + vector + relationship graph weighting), grounded multi-turn agent orchestration with guardrails, and automated evaluation harnesses.

---

## System Architecture

The application adopts a **Dual-Execution Architecture**: it can operate **100% standalone** within Next.js using local TypeScript heuristics and Ollama, or delegate heavy AI tasks to an optional **Python FastAPI AI service**.

```mermaid
flowchart TD
    subgraph Client ["Frontend Presentation Layer (Next.js 16 / React 19)"]
        UI["Archive App Workspace (archive-app.tsx)"]
        LabIngest["Ingestion Lab"]
        LabGraph["Graph Lab"]
        LabTimeline["Timeline Lab"]
        LabRetrieval["Retrieval Lab"]
        LabAdvisor["Advisor Lab"]
        EvalDash["Eval Dashboard"]
    end

    subgraph API ["Next.js API Layer (App Router)"]
        APIArchive["/api/archive (Store, Import/Export, Backups)"]
        APIIngest["/api/ingest (Preview, Commit)"]
        APIGraph["/api/graph (Synthesis)"]
        APITimeline["/api/timeline (Synthesis)"]
        APIRetrieval["/api/retrieval (Memory Search)"]
        APIAdvisor["/api/advisor (Grounded Chat)"]
        APIEvals["/api/evals (Metrics)"]
    end

    subgraph Storage ["Persistence & Data Layer"]
        ArchiveJSON[("data/archive-store.json")]
        SourcesFS[("data/sources/*")]
        BackupsFS[("data/backups/*")]
        ZodSchema["Zod Schema & SHA-256 Hasher"]
    end

    subgraph StandaloneEngine ["In-Process TS Engine"]
        TSRetrieval["Keyword & Heuristic Ranker"]
        TSAdvisor["Deterministic Answer Synthesizer"]
    end

    subgraph PythonBackend ["Optional FastAPI AI Service (port 8001)"]
        PyMain["FastAPI App (app/main.py)"]
        PyWhisper["faster-whisper (Audio Speech-to-Text)"]
        PyOCR["RapidOCR / PyTesseract (Image OCR)"]
        PyVector["ChromaDB / Embedding Store"]
        PyGraph["NetworkX Graph Traversal"]
        PyAdvisor["Agentic Multi-stage Reasoning"]
        PyEvals["Advisor Eval Harness"]
    end

    subgraph LocalAI ["Local AI Infrastructure"]
        Ollama["Ollama Runtime (qwen2.5:3b & nomic-embed-text)"]
    end

    UI --> LabIngest & LabGraph & LabTimeline & LabRetrieval & LabAdvisor & EvalDash
    LabIngest --> APIIngest
    LabGraph --> APIGraph
    LabTimeline --> APITimeline
    LabRetrieval --> APIRetrieval
    LabAdvisor --> APIAdvisor
    EvalDash --> APIEvals
    
    APIArchive --> ZodSchema --> ArchiveJSON & BackupsFS
    APIIngest --> SourcesFS

    APIRetrieval & APIAdvisor -. "Default / Fallback" .-> StandaloneEngine
    StandaloneEngine -. "Optional Local LLM" .-> Ollama

    APIRetrieval & APIAdvisor & APIIngest -. "KY_AI_BACKEND_URL set" .-> PyMain
    PyMain --> PyWhisper & PyOCR & PyVector & PyGraph & PyAdvisor & PyEvals
    PyAdvisor -. "Local Generation" .-> Ollama
```

---

## Core System Features & Interactive Labs

### 1. Ingestion Lab (`ingestion-lab.tsx`)
- **Multimodal Ingestion**: Accepts raw audio files, scanned images, documents, and plain text notes.
- **Automated Processing**: Audio transcription via `faster-whisper`, image text extraction via `RapidOCR` / `PyTesseract`, and automated text chunking.
- **Metadata & Auto-Tagging**: Extracts temporal anchors, location anchors, and suggests contextual family tags.
- **Commit-to-Archive Pipeline**: Preview extraction before committing new stories, media, and source records into the permanent local archive.

### 2. Graph Lab (`graph-lab.tsx`)
- **Family Graph Synthesis**: Builds node-edge network representations of people and their relationships (parent-child, spouse, sibling, ancestor).
- **GraphRAG-Ready Navigation**: Computes relationship distances and graph weight multipliers to enrich memory retrieval with family context.

### 3. Timeline Lab (`timeline-lab.tsx`)
- **Chronological Synthesis**: Extracts temporal references (years, life stages, historical anchors) across all memories and stories.
- **Life Sequence Generation**: Orders personal events and family milestones chronologically per person or across generations.

### 4. Retrieval Lab (`retrieval-lab.tsx`)
- **Hybrid Memory Ranking**: Combines keyword search (BM25 style), semantic vector similarity (`nomic-embed-text` / ChromaDB), and relationship graph weight multipliers.
- **Query Debugging**: Transparent score breakdown showing candidate chunk matches, relationship relevance, and retrieval latency.

### 5. Advisor Lab (`advisor-lab.tsx`)
- **Grounded Family Chat**: Answers user questions using strictly retrieved family memories with verbatim citations.
- **Multi-Stage Trace Visibility**: Displays intermediate execution steps (query parsing, memory retrieval, relationship context, response synthesis, refusal checks).
- **Refusal Guardrails**: Detects ungrounded requests or sensitive/high-risk queries and gracefully refuses without hallucinating.
- **Dual Synthesis Engines**: Uses deterministic grounded synthesis or local Ollama LLM (`qwen2.5:3b`) when active.

### 6. Eval Dashboard (`eval-dashboard.tsx`)
- **In-App Quality Monitoring**: Tracks groundedness score, citation coverage, refusal compliance, and retrieval performance across test queries.

---

## Data Preservation Architecture

- **Source-of-Truth JSON Archive**: Data is persisted in `data/archive-store.json`, keeping the archive inspectable, portable, and vendor-independent.
- **Schema Validation**: Built with Zod (`src/lib/archive-schema.ts`) to validate people, stories, events, media, and source records on every read/write.
- **Atomic Operations & Integrity**: Uses atomic file-writing protocols and SHA-256 payload integrity hashing (`src/lib/archive-storage.ts`).
- **Timestamped Backups**: Automatically generates timestamped snapshots in `data/backups/` prior to mutations.
- **Zero Lock-in Export/Import**: Full JSON archive export and import for long-term digital legacy preservation.

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 | Responsive, editorial archive UI & interactive AI labs |
| **Primary Engine** | In-Process TypeScript server modules (`src/lib/*`) | Zero-dependency heuristic execution & fallback logic |
| **AI Backend Service** | Python 3.12, FastAPI, Uvicorn | High-performance Python backend for ML/AI workflows |
| **Local LLM Runtime** | Ollama (`qwen2.5:3b`, `nomic-embed-text`) | Vendor-free, local LLM generation and embedding runtime |
| **Speech Processing** | `faster-whisper` | High-speed local audio speech-to-text transcription |
| **OCR & Document Processing** | `rapidocr-onnxruntime` / `pytesseract` / `PIL` | Scanned image and document text extraction |
| **Vector Storage** | ChromaDB (`chromadb`) / In-Memory Vector Store | Local semantic embedding indexing and similarity search |
| **Data Integrity** | Zod, Node.js `crypto` (SHA-256), `fs/promises` | Schema enforcement, hash integrity, atomic file backups |

---

## Project Layout

```
know-your-parents/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── advisor/route.ts      # Grounded advisor endpoint
│   │   │   ├── archive/              # Load, save, export, import & backup endpoints
│   │   │   ├── evals/advisor/        # In-app evaluation metrics endpoint
│   │   │   ├── graph/route.ts        # Family graph synthesis endpoint
│   │   │   ├── ingest/               # Ingestion preview & commit endpoints
│   │   │   ├── retrieval/query/      # Memory ranking search endpoint
│   │   │   └── timeline/route.ts     # Chronological timeline endpoint
│   │   ├── globals.css               # Global styling & Tailwind CSS setup
│   │   ├── layout.tsx                # Root App Router layout
│   │   └── page.tsx                  # Main entry point rendering ArchiveApp
│   ├── components/
│   │   ├── advisor-lab.tsx           # Grounded advisor chat component
│   │   ├── archive-app.tsx           # Main workspace UI container & state coordinator
│   │   ├── eval-dashboard.tsx        # Evaluation metrics dashboard component
│   │   ├── graph-lab.tsx             # Family tree network visualizer
│   │   ├── ingestion-lab.tsx         # Multimodal ingestion & chunking component
│   │   ├── retrieval-lab.tsx         # Memory retrieval & ranking debugger
│   │   └── timeline-lab.tsx          # Chronological timeline component
│   └── lib/
│       ├── advisor.ts                # TypeScript answer synthesis & guardrail logic
│       ├── advisor-types.ts          # Advisor contracts & stage trace types
│       ├── archive-schema.ts         # Zod schemas for archive validation
│       ├── archive-storage.ts        # File persistence, backups, & integrity hashing
│       ├── archive-types.ts          # Core domain data types (Person, Story, Media, etc.)
│       ├── backend-client.ts         # FastAPI proxy client (KY_AI_BACKEND_URL)
│       ├── graph.ts                  # TypeScript family graph synthesis helper
│       ├── ingestion.ts              # Ingestion preview, chunking & commit helpers
│       ├── retrieval.ts              # Hybrid relationship-aware memory ranker
│       └── timeline.ts               # Temporal anchor extraction & timeline sorting
├── backend/                          # Optional Python FastAPI AI Service
│   ├── app/
│   │   ├── main.py                   # FastAPI app entry & route handlers
│   │   ├── advisor.py                # Python agentic multi-stage advisor
│   │   ├── evals.py                  # Evaluation suite executor
│   │   ├── graph.py                  # Python relationship graph synthesizer
│   │   ├── ingestion.py              # Whisper audio transcription & OCR handlers
│   │   ├── local_ai.py               # Ollama API client & fallback models
│   │   ├── retrieval.py              # Python hybrid retrieval & ranking
│   │   ├── schemas.py                # Pydantic request/response schemas
│   │   ├── timeline.py               # Python timeline synthesis engine
│   │   └── vector_store.py           # ChromaDB integration & vector search
│   ├── evals/
│   │   └── run_advisor_eval.py       # Standalone CLI evaluation script
│   └── requirements.txt              # Python dependencies
├── docs/
│   ├── competitive-ui-audit.md       # Product design & market differentiation notes
│   ├── oss-ai-blueprint.md           # Zero-cost open-source AI architecture blueprint
│   └── preservation-plan.md          # Long-term data durability & backup specification
└── README.md
```

---

## Local Development & Setup

### 1. Standalone Next.js Setup

Run the application locally inside Next.js (no Python dependencies required):

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Optional Python FastAPI AI Service Setup

To enable local audio transcription (`faster-whisper`), OCR, ChromaDB vector indexing, and Python agentic workflows:

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

Connect Next.js to the Python service by creating `.env.local` in the project root:

```bash
cp .env.example .env.local
```

Ensure `KY_AI_BACKEND_URL` is configured:

```env
KY_AI_BACKEND_URL=http://127.0.0.1:8001
```

### 3. Local Model Setup (Ollama)

To enable local LLM answer generation and embedding generation:

1. Install [Ollama](https://ollama.ai/).
2. Pull recommended local models:

```bash
ollama pull qwen2.5:3b
ollama pull nomic-embed-text
```

Configuration environment variables:

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `KY_AI_BACKEND_URL` | *(empty)* | Optional Python FastAPI backend URL |
| `OLLAMA_ENABLE` | `true` | Enables local LLM generation when Ollama is running |
| `OLLAMA_URL` | `http://127.0.0.1:11434` | Ollama service address |
| `OLLAMA_MODEL` | `qwen2.5:3b` | Local LLM model name |
| `OLLAMA_EMBEDDING_MODEL` | `nomic-embed-text` | Local text embedding model name |
| `FASTER_WHISPER_MODEL` | `tiny` | Faster-Whisper model size |

---

## Quality Assurance & Evaluation

### Backend Evaluation Harness
Run the fixture-backed advisor evaluation suite from the terminal:

```bash
cd backend
python3.12 evals/run_advisor_eval.py
```

This verifies:
- Grounded answer mode selection
- Citation accuracy and count
- Safety refusal behavior for out-of-scope or sensitive questions
- Query response times

### In-App Evaluation Dashboard
Navigate to the **Eval Dashboard** tab within the web interface to view live accuracy metrics and run evaluation test suits directly from the browser.

---

## Documentation References

- [Preservation Plan](docs/preservation-plan.md): Data durability, schema validation, and long-term storage strategy.
- [Open-Source AI Blueprint](docs/oss-ai-blueprint.md): Zero-cost portfolio AI architecture roadmap.
- [Competitive UI Audit](docs/competitive-ui-audit.md): UX design principles and competitive differentiation analysis.
- [Backend Documentation](backend/README.md): Setup and API documentation for the Python FastAPI service.
