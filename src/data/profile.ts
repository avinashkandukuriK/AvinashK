// Single source of truth: identity, positioning, links.
// Edit content HERE — never hardcode in components.

export interface SocialLink {
  label: string;
  href: string;
  /** icon key resolved in components/Icon.astro */
  icon: 'linkedin' | 'github' | 'email';
  /** show in initial static HTML (public) or only after contact reveal */
  public: boolean;
}

export const profile = {
  name: 'Avinash K',
  title: 'AI QA Automation Engineer / SDET',
  tagline:
    '~10 years building AI-native test automation across web, mobile, API, and LLM-powered platforms. Specialized in GenAI-powered QA.',
  // Longer positioning line reused from the GitHub profile README.
  headline:
    'Senior SDET · Java Automation Engineer · AI Testing & Automation Framework Specialist',
  location: 'Austin, TX',

  // Public profiles — safe to show as visible icons in static HTML.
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

  // Sensitive — assembled/obfuscated in JS, revealed on click only.
  // Kept OUT of initial static HTML so scrapers can't harvest them.
  contact: {
    email: 'kavinash2582@gmail.com',
    phone: '629-777-6208',
  },

  githubHandle: 'avinashkandukuriK',
} as const;

export type Profile = typeof profile;
