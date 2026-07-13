// The centerpiece. Reverse-chronological roles.
// Verify every line against the résumé before shipping.

export interface Role {
  company: string;
  title: string;
  location: string;
  start: string; // display string, e.g. "Dec 2022"
  end: string; // "Present" or "Nov 2022"
  /** one-line summary — the skimmable hook */
  summary: string;
  /** 2–4 concrete, quantified highlights */
  highlights: string[];
  /** tech tags shown as chips */
  tech: string[];
}

export const experience: Role[] = [
  {
    company: 'General Motors',
    title: 'SDET / Test Automation Engineer',
    location: 'Austin, TX',
    start: 'Dec 2022',
    end: 'Present',
    summary:
      'AI-native QA: end-to-end automation validating Google Gemini LLMs and Java-based APIs.',
    highlights: [
      'Built end-to-end automation validating Google Gemini LLM responses and backend Java APIs.',
      'Drove a ~20% improvement in test authoring speed using GenAI-driven test generation.',
      'Owned AI-native QA strategy across web, API, and LLM-powered platform surfaces.',
    ],
    tech: ['Java', 'Selenium', 'REST Assured', 'LLM validation', 'GenAI', 'CI/CD'],
  },
  {
    company: 'Meijer',
    title: 'SDET / Test Automation Engineer',
    location: 'Grand Rapids, MI',
    start: 'Feb 2021',
    end: 'Nov 2022',
    summary:
      'Retail / e-commerce QA — end-to-end POS testing, led a team of 4, CI/CD on AWS.',
    highlights: [
      'Led a team of 4 on end-to-end point-of-sale (POS) automation.',
      'Stood up CI/CD pipelines on AWS EC2, cutting the regression cycle by ~25%.',
    ],
    tech: ['Java', 'Selenium', 'POS testing', 'AWS EC2', 'Jenkins', 'CI/CD'],
  },
  {
    company: 'BBVA US Bank',
    title: 'SDET / Automation Developer',
    location: 'Birmingham, AL',
    start: 'Dec 2018',
    end: 'Feb 2021',
    summary:
      'Credit monitoring & decisioning — built a Spring MVC test-management app, parallel AWS execution.',
    highlights: [
      'Built a Spring MVC4 test-management application to organize and report test execution.',
      'Introduced parallel test execution on AWS, reducing the cycle by ~40%.',
    ],
    tech: ['Java', 'Spring MVC', 'Selenium', 'AWS', 'Parallel execution'],
  },
  {
    company: 'Regions Bank',
    title: 'Test Automation Engineer',
    location: 'Birmingham, AL',
    start: 'Oct 2017',
    end: 'Dec 2018',
    summary:
      'Mortgage web & mobile — accessibility testing (JAWS, WAVE, WCAG 2.1 AA), led a team of 6.',
    highlights: [
      'Led a team of 6 across mortgage web and mobile test automation.',
      'Ran accessibility testing with JAWS, WAVE, and WCAG 2.1 AA conformance checks.',
      'Automated with TOSCA (model-based testing).',
    ],
    tech: ['TOSCA', 'Accessibility', 'JAWS', 'WAVE', 'WCAG 2.1 AA', 'Mobile'],
  },
  {
    company: 'LexisNexis',
    title: 'Automation Engineer',
    location: 'Raleigh, NC',
    start: 'Dec 2016',
    end: 'Oct 2017',
    summary:
      'Legal research platform — C#/.NET automation with SpecFlow, Cucumber, and NUnit.',
    highlights: [
      'Automated the legal research platform in C#/.NET.',
      'Built BDD suites with SpecFlow / Cucumber and NUnit.',
    ],
    tech: ['C#', '.NET', 'SpecFlow', 'Cucumber', 'NUnit'],
  },
];

export interface Education {
  degree: string;
  school: string;
  location?: string;
  date: string;
}

export const education: Education[] = [
  {
    degree: 'M.S. Information Technology',
    school: 'Murray State University',
    location: 'Murray, KY',
    date: 'Dec 2016',
  },
  {
    degree: 'B.S. Mechanical Engineering',
    school: 'Kakatiya University',
    location: 'India',
    date: 'Apr 2015',
  },
];
