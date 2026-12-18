import type { Project } from '@/lib/types';

/**
 * Deployment dossiers. Built at work, so the code is proprietary and there
 * is no public repo/demo to link to — `links` is intentionally left unset.
 * Descriptions are generalised for a public portfolio: no internal names,
 * figures, customers or pricing details.
 */
export const projects: Project[] = [
  {
    code: 'D-01',
    name: 'Enterprise AI Gateway & Agent Harness',
    period: '2026',
    description:
      'Self-hosted AI gateway and agent harness giving a large engineering organisation one governed, auditable route to many model providers and coding agents, replacing per-team API keys.',
    problem:
      'Every team held its own model-provider keys. No central control over who could call what, what it cost, or what was sent.',
    constraint:
      'Had to run self-hosted inside the corporate network, tie access to the corporate identity provider, and be operable by people other than its builders.',
    shipped:
      'Pilot taken to production: QA environment, SSO/SCIM identity integration, team budgets and audit logging, an LTS upgrade path with runbooks, and admin enablement for self-service model and budget governance.',
    evidence: 'Pilot to production · centralised model, budget and audit governance',
    impact: 'Pilot to production · centralised model, budget and audit governance',
    stack: ['AI gateway', 'Agent harness', 'Python', 'Redis', 'PostgreSQL', 'Entra ID', 'Multi-provider routing'],
    diagram: 'gateway-trace',
    featured: true,
  },
  {
    code: 'D-02',
    name: 'RFQ Quoting Platform — Ingestion Rework',
    period: '2026',
    description:
      'Ontology-grounded RAG platform that reads long, multimodal customer RFQ documents and maps requirements against a knowledge graph for quoting.',
    problem:
      'Large multimodal RFQ uploads froze the API while they were parsed, and embedding calls timed out after a model switch.',
    constraint:
      'Extraction quality could not be traded away for speed, and embedding had to be viable on CPU-only, on-prem infrastructure.',
    shipped:
      'Re-architected ingestion: Docling parsing moved off the FastAPI event loop into queued background jobs with status polling and isolated worker pools, a warm converter reused across jobs, and embedding options evaluated across cloud and on-prem CPU (GGUF via llama.cpp).',
    evidence: 'Uploads no longer freeze the API · responsiveness fixed without cutting extraction quality',
    impact: 'Uploads no longer freeze the API',
    stack: ['FastAPI', 'Docling', 'LanceDB', 'Embedding models', 'llama.cpp', 'Ontology / RDF'],
    diagram: 'rfq-pipeline',
    featured: true,
  },
  {
    code: 'D-03',
    name: 'Report Automation Platform',
    period: '2025',
    description:
      'Full-stack platform that pulls from SQL Server and Oracle, aggregates logs and CSVs through dedicated APIs, and auto-populates DOCX deliverables.',
    problem: 'End-to-end report turnaround took eight hours of manual assembly.',
    constraint:
      'Concurrent report runs had to stay stable against legacy SQL Server and Oracle sources.',
    shipped:
      'React + FastAPI platform with custom connection pooling, log/CSV aggregation APIs and DOCX auto-population.',
    evidence: 'Report turnaround cut from 8 hours to under 2 minutes (240x)',
    impact: 'Report turnaround cut from 8 hours to under 2 minutes (240x)',
    stack: ['React', 'FastAPI', 'Python', 'SQL Server', 'Oracle'],
    featured: true,
  },
  {
    code: 'D-04',
    name: 'Multi-Agent Analytics Framework',
    period: '2025',
    description:
      'LangGraph framework that turns natural-language questions into governed analytics over a SQL Lakehouse and Power BI semantic models.',
    problem:
      'Analytics teams hand-wrote SQL/DAX against semantic models for routine questions.',
    constraint:
      'Answers had to stay grounded in governed semantic models, and quality had to be measured, not asserted.',
    shipped:
      'Specialised agents for SQL/DAX generation, evaluation, metadata enrichment, query suggestion and pruning; benchmarked with DeepEval against the incumbent copilot.',
    evidence: 'Outperformed the incumbent by 35% on groundedness and 41% on accuracy (DeepEval)',
    impact: 'Query-based insights over existing semantic models',
    stack: ['LangGraph', 'Python', 'DAX', 'Power BI', 'SQL Lakehouse', 'DeepEval'],
    featured: true,
  },
  {
    code: 'D-05',
    name: 'Enterprise RAG Chatbot',
    period: '2023 — 2024',
    description:
      'RAG assistant built with a team of five: Spark ingestion pipelines, chunking and vectorisation for retrieval relevance, intent classification, prompt optimisation, and persistent chat history synced across browser tabs.',
    problem:
      'A global technical event needed instant, accurate answers for a very large live audience.',
    constraint:
      'Responsible-AI compliance and multi-region reliability were non-negotiable, not afterthoughts.',
    shipped:
      'Containerised inference services across six regions, with retrieval pipelines achieving 90%+ retrieval accuracy.',
    evidence: '80K+ users served during a live event · 95%+ Responsible AI compliance',
    impact: '80K+ users served during a live event · 95%+ Responsible AI compliance',
    stack: ['Python', 'Spark', 'Semantic Kernel', 'Docker', 'Azure', 'Vector DB'],
    featured: true,
  },
];
