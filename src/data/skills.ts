// Categorized skills. No percentage bars — plain, scannable groups.
// Categories from CLAUDE.md; item lists are editable seed — verify vs. résumé.

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: 'AI & GenAI Tools',
    items: [
      'LLM response validation',
      'Google Gemini',
      'GenAI test generation',
      'Prompt-based test design',
    ],
  },
  {
    category: 'Testing Tools',
    items: ['Playwright', 'Selenium', 'Appium', 'Cypress', 'TOSCA', 'REST Assured', 'Postman'],
  },
  {
    category: 'Languages',
    items: ['Java', 'C#', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    category: 'Frameworks',
    items: [
      'Playwright Test',
      'Cucumber (BDD)',
      'SpecFlow',
      'TestNG',
      'JUnit',
      'NUnit',
      'Robot Framework',
      'Spring Boot',
    ],
  },
  {
    category: 'CI/CD & Version Control',
    items: ['GitHub Actions', 'Jenkins', 'AWS EC2', 'Docker', 'Git'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
  },
  {
    category: 'Performance Testing',
    items: ['JMeter', 'Gatling'],
  },
  {
    category: 'Test Management',
    items: ['Jira', 'Zephyr', 'TestRail', 'ExtentReports'],
  },
  {
    category: 'Methodologies',
    items: ['Agile / Scrum', 'BDD', 'Shift-left testing', 'Accessibility (WCAG 2.1 AA)'],
  },
];
