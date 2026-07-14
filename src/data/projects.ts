// Curated public repos to feature (depth over breadth) plus NDA-safe
// employer case studies. Components render from this file; do not hardcode
// portfolio copy in Astro templates.

export interface FeaturedRepo {
  /** exact repo name under the configured GitHub handle */
  slug: string;
  category: string;
  proof: string;
  outcome: string;
  stack: string[];
  filter: 'E2E Automation' | 'API Testing' | 'Mobile' | 'Performance' | 'AI / Agents';
  /** shown if live GitHub metadata is empty/unavailable */
  fallback: {
    description: string;
    language: string;
  };
}

export const featuredRepos: FeaturedRepo[] = [
  {
    slug: 'api-test-framework-cucumber-spring',
    category: 'API Automation',
    proof: 'Parallel Cucumber + Spring Boot framework with REST, DB, CSV, and reporting layers.',
    outcome: 'Shows backend test depth beyond UI automation.',
    stack: ['Java', 'Spring Boot', 'Cucumber', 'REST Assured', 'ExtentReports'],
    filter: 'API Testing',
    fallback: {
      description:
        'Parallel Cucumber + Spring Boot API test framework with DB validation, CSV-driven data, and ExtentReports.',
      language: 'Java',
    },
  },
  {
    slug: 'MobileAppiumFramework',
    category: 'Mobile Automation',
    proof: 'Appium framework structure for Android/iOS-style mobile regression suites.',
    outcome: 'Demonstrates mobile automation coverage for recruiter and engineering review.',
    stack: ['Java', 'Appium', 'Mobile QA', 'TestNG'],
    filter: 'Mobile',
    fallback: {
      description: 'Mobile test automation framework built on Appium.',
      language: 'Java',
    },
  },
  {
    slug: 'CypressFrameworks',
    category: 'Web E2E',
    proof: 'Cypress-based web automation framework for browser workflows and regression checks.',
    outcome: 'Adds modern JavaScript test tooling alongside Java-heavy SDET experience.',
    stack: ['Cypress', 'JavaScript', 'E2E Testing'],
    filter: 'E2E Automation',
    fallback: {
      description: 'End-to-end web automation framework using Cypress.',
      language: 'JavaScript',
    },
  },
  {
    slug: 'ParallelTesting_Csharp',
    category: 'Parallel Execution',
    proof: 'C#/.NET automation focused on concurrent execution patterns.',
    outcome: 'Supports the resume story around cycle-time reduction and scalable runs.',
    stack: ['C#', '.NET', 'Parallel Testing', 'NUnit'],
    filter: 'Performance',
    fallback: {
      description: 'Parallel test execution framework in C#/.NET.',
      language: 'C#',
    },
  },
  {
    slug: 'RobotCucumberFramework',
    category: 'BDD Automation',
    proof: 'Robot Framework and Cucumber-style BDD automation structure.',
    outcome: 'Shows flexible framework thinking across multiple testing ecosystems.',
    stack: ['Robot Framework', 'Cucumber', 'BDD', 'Python'],
    filter: 'E2E Automation',
    fallback: {
      description: 'BDD automation combining Robot Framework and Cucumber.',
      language: 'Python',
    },
  },
];

export interface CaseStudy {
  title: string;
  employer: string;
  metric: string;
  problem: string;
  approach: string;
  impact: string;
  tech: string[];
  stats: Array<{
    label: string;
    value: string;
  }>;
}

export interface SpotlightProject {
  title: string;
  eyebrow: string;
  status: string;
  summary: string;
  proof: string[];
  stack: string[];
}

export const spotlightProjects: SpotlightProject[] = [
  {
    title: 'Playwright TypeScript automation framework',
    eyebrow: 'Modern web automation',
    status: 'Capability focus',
    summary:
      'A recruiter-facing focus area for modern E2E automation: typed page objects, reliable locators, API-assisted setup, trace-first debugging, and CI-ready execution.',
    proof: [
      'Positions Avinash for teams standardizing on Playwright over older Selenium-only stacks.',
      'Highlights TypeScript, test isolation, fixtures, trace viewer workflows, and cross-browser regression strategy.',
      'Can become a linked GitHub card as soon as a public Playwright TS repo is added.',
    ],
    stack: ['Playwright', 'TypeScript', 'Page Objects', 'Fixtures', 'Trace Viewer', 'GitHub Actions'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title: 'Gemini LLM validation harness',
    employer: 'General Motors',
    metric: '+20%',
    problem:
      'Validate Google Gemini LLM responses alongside backend Java API behavior without exposing proprietary platform details.',
    approach:
      'Paired deterministic API assertions with LLM output checks and GenAI-assisted test generation patterns.',
    impact:
      '~20% faster test authoring while strengthening AI-native QA coverage.',
    tech: ['Java', 'REST Assured', 'Google Gemini', 'LLM validation', 'GenAI QA'],
    stats: [
      { label: 'Domain', value: 'Automotive AI' },
      { label: 'Role', value: 'SDET' },
      { label: 'Stack', value: 'LLM + API' },
      { label: 'Impact', value: '+20%' },
    ],
  },
  {
    title: 'Retail POS regression acceleration',
    employer: 'Meijer',
    metric: '-25%',
    problem:
      'Keep e-commerce and point-of-sale workflows reliable across frequent releases.',
    approach:
      'Led a 4-person automation effort and wired regression execution into AWS EC2-based CI/CD flows.',
    impact:
      'Cut regression cycle time by ~25% and improved confidence around POS changes.',
    tech: ['Java', 'Selenium', 'POS testing', 'AWS EC2', 'Jenkins'],
    stats: [
      { label: 'Domain', value: 'Retail POS' },
      { label: 'Team', value: '4' },
      { label: 'Platform', value: 'AWS EC2' },
      { label: 'Impact', value: '-25%' },
    ],
  },
  {
    title: 'Banking test-management and parallel execution',
    employer: 'BBVA US Bank',
    metric: '-40%',
    problem:
      'Credit monitoring and decisioning workflows needed faster execution and clearer test visibility.',
    approach:
      'Built a Spring MVC4 test-management app and introduced parallel AWS execution.',
    impact:
      'Reduced cycle time by ~40% while improving reporting and test organization.',
    tech: ['Java', 'Spring MVC', 'Selenium', 'AWS', 'Parallel execution'],
    stats: [
      { label: 'Domain', value: 'Banking' },
      { label: 'Tooling', value: 'Spring MVC' },
      { label: 'Execution', value: 'Parallel' },
      { label: 'Impact', value: '-40%' },
    ],
  },
  {
    title: 'Accessible mortgage automation',
    employer: 'Regions Bank',
    metric: 'WCAG',
    problem:
      'Mortgage web and mobile testing needed automation plus accessibility confidence.',
    approach:
      'Led a team of 6 across automation and accessibility checks using JAWS, WAVE, and WCAG 2.1 AA practices.',
    impact:
      'Brought accessibility rigor into the QA delivery process for regulated financial workflows.',
    tech: ['TOSCA', 'Accessibility', 'JAWS', 'WAVE', 'WCAG 2.1 AA'],
    stats: [
      { label: 'Domain', value: 'Mortgage' },
      { label: 'Team', value: '6' },
      { label: 'Standard', value: 'WCAG 2.1 AA' },
      { label: 'Focus', value: 'A11y' },
    ],
  },
];
