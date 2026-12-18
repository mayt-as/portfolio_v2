/**
 * Annotated RFQ-to-BOM ingestion pipeline, engineering-drawing style.
 * Retrieval today is LanceDB; the Milvus move is directed, not yet landed.
 */
const BOXES = [
  { n: 1, title: 'RFQ upload', note: 'Multimodal PDF, API returns a job ID immediately' },
  { n: 2, title: 'Background parse', note: 'Docling on a worker thread — event loop stays free' },
  { n: 3, title: 'Chunk + embed', note: 'Embedding evaluated cloud vs on-prem CPU (GGUF)' },
  { n: 4, title: 'Retrieve', note: 'LanceDB today; Milvus move directed, not yet landed' },
  { n: 5, title: 'Ontology analysis', note: 'Requirements mapped against the knowledge graph' },
] as const;

export default function RfqDiagram() {
  return (
    <figure className="mt-8 border-2 border-ink bg-bg">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink px-4 py-3 sm:px-5">
        <span className="font-mono text-xs uppercase tracking-[0.2em]">
          Fig. 2 — RFQ ingestion pipeline
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
          Scale: NTS △
        </span>
      </figcaption>

      <div className="px-4 py-5 sm:px-5">
        <ol className="grid gap-x-3 gap-y-8 sm:grid-cols-2 sm:gap-y-3 lg:grid-cols-5 lg:gap-x-9">
          {BOXES.map((box, i) => (
            <li key={box.n} className="relative min-w-0 border border-ink bg-surface p-3">
              <span
                aria-hidden="true"
                className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-ink bg-bg font-mono text-[0.6rem]"
              >
                {box.n}
              </span>
              <p className="break-words font-mono text-xs font-semibold uppercase tracking-wide text-ink">
                {box.title}
              </p>
              <p className="mt-1.5 break-words text-xs leading-relaxed text-muted">{box.note}</p>
              {i < BOXES.length - 1 && (
                <>
                  {/* Desktop: connector centred in the 2.25rem gap, shaft spanning
                      edge to edge, arrowhead touching the next box. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 12"
                    className="absolute -right-9 top-1/2 z-10 hidden h-3 w-9 -translate-y-1/2 text-accent lg:block"
                    fill="none"
                  >
                    <line x1="0" y1="6" x2="28" y2="6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M27 1 L36 6 L27 11 Z" fill="currentColor" />
                  </svg>
                  {/* Mobile stacked: connector centred in the vertical gap, pointing down. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 32"
                    className="absolute -bottom-8 left-1/2 z-10 h-8 w-3 -translate-x-1/2 text-accent sm:hidden"
                    fill="none"
                  >
                    <line x1="6" y1="0" x2="6" y2="24" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M1 23 L6 32 L11 23 Z" fill="currentColor" />
                  </svg>
                </>
              )}
            </li>
          ))}
        </ol>

        <div className="dimension-line mt-6" aria-hidden="true" />
        <p className="mt-2 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.15em] text-muted">
          General notes: 1. Ingest and analysis run on separate worker pools. 2. Status is polled
          by job ID. 3. Responsiveness fixed; no raw speed claim is made.
        </p>
      </div>
    </figure>
  );
}
