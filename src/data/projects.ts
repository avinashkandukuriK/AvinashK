// Curated public repos to feature (depth over breadth) + optional NDA-safe
// case studies. Repo METADATA (stars, description, language) is fetched at
// BUILD time in lib/github.ts — the `fallback` here is used if the API is
// unreachable or rate-limited, so the build never fails on network.

export interface FeaturedRepo {
  /** exact repo name under the configured GitHub handle */
  slug: string;
  /** shown if the live description is empty/unavailable */
  fallback: {
    description: string;
    language: string;
  };
}

// 4–5 strongest automation-framework repos. `Java_task` intentionally excluded
// (DSA/interview practice, not a portfolio piece).
export const featuredRepos: FeaturedRepo[] = [
  {
    slug: 'api-test-framework-cucumber-spring',
    fallback: {
      description:
        'Parallel Cucumber + Spring Boot API test framework with DB validation, CSV-driven data, and ExtentReports.',
      language: 'Java',
    },
  },
  {
    slug: 'MobileAppiumFramework',
    fallback: {
      description: 'Mobile test automation framework built on Appium.',
      language: 'Java',
    },
  },
  {
    slug: 'CypressFrameworks',
    fallback: {
      description: 'End-to-end web automation framework using Cypress.',
      language: 'JavaScript',
    },
  },
  {
    slug: 'ParallelTesting_Csharp',
    fallback: {
      description: 'Parallel test execution framework in C#/.NET.',
      language: 'C#',
    },
  },
  {
    slug: 'RobotCucumberFramework',
    fallback: {
      description: 'BDD automation combining Robot Framework and Cucumber.',
      language: 'Python',
    },
  },
];

// Optional NDA-safe case studies for private employer work.
// Architecture + impact only — no proprietary detail, no code links.
export interface CaseStudy {
  title: string;
  employer: string;
  problem: string;
  approach: string;
  impact: string;
  tech: string[];
}

export const caseStudies: CaseStudy[] = [
  // Draft — confirm what is NDA-safe before enabling.
  // {
  //   title: 'LLM response validation harness',
  //   employer: 'General Motors',
  //   problem: 'Validate Google Gemini LLM outputs at scale alongside backend Java APIs.',
  //   approach: 'Built an end-to-end harness pairing deterministic API assertions with LLM output checks.',
  //   impact: '~20% faster test authoring via GenAI-driven generation.',
  //   tech: ['Java', 'REST Assured', 'LLM validation'],
  // },
];
