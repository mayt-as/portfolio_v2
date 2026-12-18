import type { SkillGroup } from '@/lib/types';

/** Rendered as a toolkit index (ruled rows), not a pill cloud. */
export const skills: SkillGroup[] = [
  {
    label: 'AI & Agents',
    items: [
      'AI gateway & agent harness',
      'LLMOps',
      'Multi-provider model routing',
      'LangGraph',
      'LangChain',
      'Semantic Kernel',
      'RAG',
      'Multi-agent systems',
      'Prompt engineering',
      'DeepEval',
      'Milvus',
      'Docling',
    ],
  },
  {
    label: 'Machine Learning',
    items: [
      'PyTorch',
      'Hugging Face Transformers',
      'Embedding models',
      'llama.cpp (GGUF)',
      'Computer Vision',
      'YOLO',
      'OpenCV',
    ],
  },
  {
    label: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Async background jobs',
      'Docker',
      'Redis',
      'PostgreSQL',
      'SQL Server',
      'Oracle',
    ],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    label: 'Data & Cloud',
    items: [
      'Azure',
      'Entra ID SSO/SCIM',
      'RBAC',
      'Databricks',
      'Snowflake',
      'Microsoft Fabric',
      'Apache Spark',
      'SSIS',
      'Power BI',
      'DAX',
      'SharePoint',
      'Vector databases',
    ],
  },
];
