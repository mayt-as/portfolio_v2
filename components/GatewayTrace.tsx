'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * The one interactive piece: step a request through the AI gateway.
 * Identity -> budget -> routing -> provider -> audit.
 */
const STAGES = [
  {
    id: 'identity',
    label: 'Identity',
    detail:
      'The caller authenticates through corporate SSO. Team membership and role are resolved before anything else happens — no anonymous keys.',
  },
  {
    id: 'budget',
    label: 'Budget',
    detail:
      'The team budget and rate limits are checked up front. A request that would breach its budget is refused here, not discovered on an invoice later.',
  },
  {
    id: 'routing',
    label: 'Routing',
    detail:
      'The gateway resolves the requested model or agent to an approved provider route, applying team-level model and budget governance.',
  },
  {
    id: 'provider',
    label: 'Provider',
    detail:
      'The request is forwarded to the selected model provider through the self-hosted gateway. Provider keys never leave the gateway.',
  },
  {
    id: 'audit',
    label: 'Audit log',
    detail:
      'Usage, cost and outcome are written to the audit log, so every call is attributable to a person, a team and a budget.',
  },
] as const;

export default function GatewayTrace() {
  const [step, setStep] = useState(0);
  const stage = STAGES[step];

  return (
    <figure className="mt-8 border-2 border-ink bg-bg">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink px-4 py-3 sm:px-5">
        <span className="font-mono text-xs uppercase tracking-[0.2em]">
          Fig. 1 — Request trace, AI gateway
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
          Scale: NTS △
        </span>
      </figcaption>

      <div className="px-4 py-5 sm:px-5">
        <ol className="grid grid-cols-5" aria-label="Gateway request stages">
          {STAGES.map((s, i) => (
            <li key={s.id} className="relative min-w-0">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-5 h-[2px] w-full -translate-x-1/2 -translate-y-1/2',
                    i <= step ? 'bg-accent' : 'bg-border'
                  )}
                />
              )}
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={i === step ? 'step' : undefined}
                aria-label={`Stage ${i + 1}: ${s.label}`}
                className="relative z-10 flex min-h-11 w-full flex-col items-center gap-2 px-0.5 py-1 text-center"
              >
                <span
                  className={cn(
                    'flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 font-mono text-xs',
                    i === step
                      ? 'border-accent bg-accent text-white'
                      : i < step
                        ? 'border-accent bg-surface text-accent'
                        : 'border-ink bg-surface text-ink'
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    'break-words font-mono text-[0.6rem] uppercase leading-tight tracking-wide sm:text-[0.65rem]',
                    i === step ? 'font-semibold text-ink' : 'text-muted'
                  )}
                >
                  {s.label}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div aria-live="polite" className="mt-5 border-t border-border pt-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Step {step + 1} of {STAGES.length} — {stage.label}
          </p>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{stage.detail}</p>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="min-h-11 border-2 border-ink px-4 py-2 font-mono text-xs uppercase tracking-wide text-ink transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(STAGES.length - 1, s + 1))}
            disabled={step === STAGES.length - 1}
            className="min-h-11 border-2 border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wide text-bg transition-colors enabled:hover:border-accent enabled:hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35"
          >
            Next →
          </button>
        </div>
      </div>
    </figure>
  );
}
