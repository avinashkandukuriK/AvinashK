export type ProficiencyLevel = 'Primary' | 'Strong' | 'Working';

export interface CoreProficiency {
  category: string;
  accent: string;
  items: {
    name: string;
    level: ProficiencyLevel;
  }[];
}

export interface ToolRailItem {
  label: string;
  mark: string;
  tone: string;
}

export const coreProficiencies: CoreProficiency[] = [
  {
    category: 'Test Automation',
    accent: 'emerald',
    items: [
      { name: 'Playwright', level: 'Primary' },
      { name: 'Cypress', level: 'Strong' },
      { name: 'Selenium', level: 'Primary' },
      { name: 'Appium', level: 'Strong' },
    ],
  },
  {
    category: 'Languages',
    accent: 'sky',
    items: [
      { name: 'TypeScript', level: 'Strong' },
      { name: 'JavaScript', level: 'Strong' },
      { name: 'Java', level: 'Primary' },
      { name: 'Python', level: 'Working' },
    ],
  },
  {
    category: 'API & Performance',
    accent: 'amber',
    items: [
      { name: 'REST Assured', level: 'Primary' },
      { name: 'Postman', level: 'Primary' },
      { name: 'JMeter', level: 'Strong' },
      { name: 'K6 / Gatling', level: 'Working' },
    ],
  },
  {
    category: 'CI/CD & Cloud',
    accent: 'violet',
    items: [
      { name: 'GitHub Actions', level: 'Strong' },
      { name: 'Jenkins', level: 'Primary' },
      { name: 'Docker', level: 'Working' },
      { name: 'AWS EC2', level: 'Strong' },
    ],
  },
];

export const toolRail: ToolRailItem[] = [
  { label: 'JavaScript', mark: 'JS', tone: 'border-yellow-300/25 bg-yellow-300/10 text-yellow-200' },
  { label: 'TypeScript', mark: 'TS', tone: 'border-sky-300/25 bg-sky-300/10 text-sky-200' },
  { label: 'Java', mark: 'J', tone: 'border-red-300/25 bg-red-300/10 text-red-200' },
  { label: 'GitHub Actions', mark: 'GH', tone: 'border-blue-300/25 bg-blue-300/10 text-blue-200' },
  { label: 'AWS', mark: 'AWS', tone: 'border-orange-300/25 bg-orange-300/10 text-orange-200' },
  { label: 'Postman', mark: 'PM', tone: 'border-orange-400/25 bg-orange-400/10 text-orange-200' },
  { label: 'K6', mark: 'K6', tone: 'border-violet-300/25 bg-violet-300/10 text-violet-200' },
  { label: 'JMeter', mark: 'JM', tone: 'border-red-400/25 bg-red-400/10 text-red-200' },
  { label: 'CircleCI', mark: 'CI', tone: 'border-zinc-300/25 bg-zinc-300/10 text-zinc-200' },
  { label: 'Docker', mark: 'D', tone: 'border-cyan-300/25 bg-cyan-300/10 text-cyan-200' },
  { label: 'Jira', mark: 'JR', tone: 'border-blue-400/25 bg-blue-400/10 text-blue-200' },
  { label: 'Allure', mark: 'AR', tone: 'border-amber-300/25 bg-amber-300/10 text-amber-200' },
  { label: 'BrowserStack', mark: 'BS', tone: 'border-orange-300/25 bg-orange-300/10 text-orange-200' },
  { label: 'Azure', mark: 'AZ', tone: 'border-sky-400/25 bg-sky-400/10 text-sky-200' },
];
