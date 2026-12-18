import type { SiteConfig } from '@/lib/types';

/**
 * Identity, contact details and everything used for SEO / social cards.
 * Changing a value here updates it everywhere on the site.
 */
export const site: SiteConfig = {
  name: 'Satyam Pandey',
  role: 'AI Forward Deployed Engineer',
  tagline:
    'I build AI systems that survive production — an enterprise AI gateway and agent harness, retrieval platforms and the backends that hold them together.',
  location: 'Pune, Maharashtra, India',
  email: 'satyampandey684@gmail.com',
  url: 'https://mayt-as.github.io/portfolio_v2',
  careerStartDate: '2023-02-14',

  avatar: '/satyam_avatar.png',
  photo: '/operator-plate.svg',
  resume: '/Satyam_Pandey_Resume.pdf',

  socials: [
    { label: 'GitHub', href: 'https://www.github.com/mayt-as', icon: 'Github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/satyampande', icon: 'Linkedin' },
    { label: 'LeetCode', href: 'https://www.leetcode.com/u/satyampande', icon: 'Code2' },
    { label: 'Email', href: 'mailto:satyampandey684@gmail.com', icon: 'Mail' },
  ],

  keywords: [
    'Satyam Pandey',
    'AI Forward Deployed Engineer',
    'AI gateway',
    'Agent harness',
    'Multi-agent systems',
    'LangGraph',
    'RAG',
    'LLMOps',
    'FastAPI',
    'Python',
    'Azure',
  ],

  footerNote: 'Deployment record, Rev. Dec 2026. Built with Next.js and Tailwind; deployed on GitHub Pages.',
};
