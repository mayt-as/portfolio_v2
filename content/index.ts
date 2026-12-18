import type { Section } from '@/lib/types';
import { site } from './site';
import { experience } from './experience';
import { projects } from './projects';
import { skills } from './skills';
import { education } from './education';
import { certifications } from './certifications';
import { writing } from './writing';

export { site };

/**
 * THE PAGE — a deployment record, newest evidence first.
 * Order here is order on screen; each entry's `nav` label is picked up by
 * the header automatically.
 */
export const sections: Section[] = [
  {
    id: 'home',
    type: 'hero',
    content: {
      headline: 'Systems that survive production.',
      intro: [
        'AI Forward Deployed Engineer at Visteon, working on production AI platforms — an enterprise AI gateway and agent harness, multi-agent frameworks, retrieval systems and the backends that hold them together.',
        'Previously at MAQ Software, where I led RAG platforms serving 80K+ users and shipped analytics agents on top of enterprise data.',
      ],
      actions: [
        { label: 'View deployment record', href: '#work' },
        { label: 'Get in touch', href: '#contact' },
      ],
    },
  },
  {
    id: 'about',
    type: 'about',
    title: 'Overview',
    nav: 'Overview',
    description: 'General notes + instrument panel — the operator, the postings, the figures as evidenced.',
    content: {
      paragraphs: [
        'I work on the part of AI that is unglamorous and decisive: making a promising prototype survive real users, real data and real latency budgets. That usually means multi-agent orchestration, retrieval quality, and backend architecture that does not fall over.',
        'At Visteon I architect and deploy AI systems and the platforms around them — an enterprise AI gateway and agent harness that took model access from per-team keys to governed, auditable self-service, document-intelligence and quoting pipelines over multimodal engineering documents, and a report automation platform that took reporting from eight hours to under two minutes.',
        'Before that, at MAQ Software, I led large-scale AI initiatives: RAG chatbots serving 80K+ users, multi-agent analytics frameworks on LangGraph, Spark data pipelines, and cloud-native deployments across six regions. Responsible AI and enterprise reliability were non-negotiable constraints, not afterthoughts.',
      ],
      stats: [
        { value: '4+', label: 'Years building production AI' },
        { value: '80K+', label: 'Users served by RAG platforms' },
        { value: '240x', label: 'Report turnaround cut (8h to <2m)' },
        { value: '+41%', label: 'Accuracy vs Power BI Copilot (DeepEval)' },
        { value: '90%+', label: 'Retrieval accuracy (Spark pipelines)' },
        { value: `${certifications.length}`, label: 'Certifications, valid into 2027' },
      ],
    },
  },
  {
    id: 'work',
    type: 'projects',
    title: 'Deployment dossiers',
    nav: 'Work',
    description:
      'Built at work, so the code is proprietary — here is what these systems do, what constrained them, and the evidence they shipped.',
    content: { items: projects },
  },
  {
    id: 'experience',
    type: 'experience',
    title: 'Service log',
    nav: 'Experience',
    description: 'Postings, entries and evidence — stamped sheets S-01 onwards.',
    content: { items: experience },
  },
  {
    id: 'skills',
    type: 'skills',
    title: 'Toolkit index',
    nav: 'Skills',
    content: { groups: skills },
  },
  {
    id: 'certifications',
    type: 'certifications',
    title: 'Certifications',
    content: { items: certifications },
  },
  {
    id: 'education',
    type: 'education',
    title: 'Education',
    content: { items: education },
  },
  {
    id: 'writing',
    type: 'writing',
    title: 'Writing',
    nav: 'Writing',
    content: { items: writing },
  },
  {
    id: 'contact',
    type: 'contact',
    title: 'Get in touch',
    nav: 'Contact',
    content: {
      blurb: 'Reach out on LinkedIn or by email.',
      links: site.socials.filter((link) => link.label === 'LinkedIn' || link.label === 'Email'),
    },
  },
];
