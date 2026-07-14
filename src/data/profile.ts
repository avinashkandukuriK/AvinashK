// Single source of truth: identity, positioning, links.
// Edit content here instead of hardcoding profile copy in components.

export interface SocialLink {
  label: string;
  href: string;
  icon: 'linkedin' | 'github' | 'email' | 'external';
  public: boolean;
}

export interface SocialPlaceholder {
  label: string;
  status: string;
  note: string;
  icon: 'external' | 'github' | 'linkedin';
}

export const profile = {
  name: 'Avinash K',
  title: 'AI QA Automation Engineer / SDET',
  tagline:
    '~10 years building AI-native test automation across web, mobile, API, and LLM-powered platforms. Specialized in GenAI-powered QA.',
  headline:
    'Senior SDET · Java Automation Engineer · AI Testing & Automation Framework Specialist',
  location: 'Austin, TX',
  availability: {
    label: 'Open to new projects',
    detail:
      'Senior SDET, AI QA, Playwright TypeScript frameworks, and automation leadership.',
  },

  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/avinash-k-991685140/',
      icon: 'linkedin',
      public: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/avinashkandukuriK',
      icon: 'github',
      public: true,
    },
  ] satisfies SocialLink[],

  socialPlaceholders: [
    {
      label: 'Technical blog',
      status: 'Coming soon',
      note: 'Future home for Playwright TS, GenAI QA, and LLM testing writeups.',
      icon: 'external',
    },
    {
      label: 'Playwright TS repo',
      status: 'Next proof asset',
      note: 'Reserved for a public framework repo once it is ready to feature.',
      icon: 'github',
    },
    {
      label: 'LinkedIn articles',
      status: 'Planned',
      note: 'Can showcase thought leadership around AI-native QA and accessibility.',
      icon: 'linkedin',
    },
  ] satisfies SocialPlaceholder[],

  contact: {
    email: 'kavinash2582@gmail.com',
    phone: '629-777-6208',
  },

  githubHandle: 'avinashkandukuriK',
} as const;

export type Profile = typeof profile;
