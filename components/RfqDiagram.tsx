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
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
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
                <span
                  aria-hidden="true"
                  className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-accent lg:block"
                >
                  →
                </span>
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
