// Single résumé source. Feeds BOTH the /resume page and the downloadable PDF
// so they never drift. Re-exports the shared data so there is one truth.

import { profile } from './profile';
import { experience, education } from './experience';
import { skills } from './skills';

export const resume = {
  profile,
  experience,
  education,
  skills,

  // Short professional summary for the top of the résumé.
  summary:
    'AI QA Automation Engineer / SDET with ~10 years designing AI-native test ' +
    'automation across web, mobile, API, and LLM-powered platforms. Deep experience ' +
    'building parallel, CI/CD-integrated frameworks in Java and C#, with a track record ' +
    'of measurable cycle-time and coverage gains. Accessibility-testing background ' +
    '(WCAG 2.1 AA). Currently focused on GenAI-powered QA and LLM response validation.',

  // Path to the downloadable PDF asset (in /public).
  pdfPath: '/resume.pdf',
} as const;

export type Resume = typeof resume;
