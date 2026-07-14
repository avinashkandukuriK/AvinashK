export interface Strength {
  eyebrow: string;
  title: string;
  description: string;
  tools: string[];
}

export const metrics = [
  {
    value: '~10 yrs',
    label: 'QA / SDET depth',
    tone: 'text-accent',
  },
  {
    value: '40%',
    label: 'cycle reduction',
    tone: 'text-signal',
  },
  {
    value: '25%',
    label: 'regression saved',
    tone: 'text-signal-cool',
  },
  {
    value: '20%',
    label: 'faster authoring',
    tone: 'text-signal-violet',
  },
] as const;

export const credibility = [
  'General Motors',
  'Meijer',
  'BBVA US Bank',
  'Regions Bank',
  'LexisNexis',
] as const;

export const strengths: Strength[] = [
  {
    eyebrow: 'AI-native',
    title: 'LLM and GenAI QA',
    description:
      'Validation strategy for Gemini-backed platforms, prompt-driven test design, and measurable test authoring speed gains.',
    tools: ['Google Gemini', 'LLM validation', 'GenAI test generation'],
  },
  {
    eyebrow: 'Frameworks',
    title: 'Automation architecture',
    description:
      'Maintainable web, mobile, API, and BDD frameworks built for parallel execution, reporting, and CI/CD gates.',
    tools: ['Playwright TS', 'Java', 'Selenium', 'REST Assured', 'Appium', 'Cypress'],
  },
  {
    eyebrow: 'Delivery',
    title: 'Enterprise quality systems',
    description:
      'Regression acceleration, accessibility coverage, backend validation, and QA leadership across regulated teams.',
    tools: ['AWS EC2', 'Jenkins', 'WCAG 2.1 AA', 'TOSCA'],
  },
] as const;
