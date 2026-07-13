#!/usr/bin/env python3
"""Regenerate public/resume.pdf.

Keep this in sync with src/data/resume.ts (single source of truth). Run after
content changes:  pip install reportlab && python scripts/build-resume-pdf.py
"""
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.enums import TA_LEFT

INK = "#0f172a"; ACC = "#0f766e"; MUT = "#64748b"

doc = SimpleDocTemplate(
    "public/resume.pdf", pagesize=LETTER,
    leftMargin=0.7 * inch, rightMargin=0.7 * inch,
    topMargin=0.6 * inch, bottomMargin=0.6 * inch,
    title="Avinash K — Resume", author="Avinash K",
)
ss = getSampleStyleSheet()
name = ParagraphStyle('name', parent=ss['Title'], fontSize=22, textColor=HexColor(INK), spaceAfter=2, alignment=TA_LEFT)
sub = ParagraphStyle('sub', parent=ss['Normal'], fontSize=11, textColor=HexColor(ACC), spaceAfter=1)
meta = ParagraphStyle('meta', parent=ss['Normal'], fontSize=9, textColor=HexColor(MUT), spaceAfter=8)
h2 = ParagraphStyle('h2', parent=ss['Heading2'], fontSize=12, textColor=HexColor(INK), spaceBefore=10, spaceAfter=4)
role = ParagraphStyle('role', parent=ss['Normal'], fontSize=10.5, textColor=HexColor(INK), spaceAfter=0)
dates = ParagraphStyle('dates', parent=ss['Normal'], fontSize=9, textColor=HexColor(MUT), spaceAfter=2)
body = ParagraphStyle('body', parent=ss['Normal'], fontSize=9.5, textColor=HexColor('#334155'), leading=13, spaceAfter=2)
bullet = ParagraphStyle('bullet', parent=body, leftIndent=12, bulletIndent=2)

E = []
E.append(Paragraph("Avinash K", name))
E.append(Paragraph("AI QA Automation Engineer / SDET", sub))
E.append(Paragraph("Austin, TX &nbsp;·&nbsp; kavinash2582@gmail.com &nbsp;·&nbsp; linkedin.com/in/avinash-k-991685140 &nbsp;·&nbsp; github.com/avinashkandukuriK", meta))
E.append(HRFlowable(width="100%", thickness=0.7, color=HexColor('#e2e8f0')))

E.append(Paragraph("Summary", h2))
E.append(Paragraph(
    "AI QA Automation Engineer / SDET with ~10 years designing AI-native test automation across web, "
    "mobile, API, and LLM-powered platforms. Deep experience building parallel, CI/CD-integrated frameworks "
    "in Java and C#, with measurable cycle-time and coverage gains. Accessibility-testing background "
    "(WCAG 2.1 AA). Currently focused on GenAI-powered QA and LLM response validation.", body))

E.append(Paragraph("Experience", h2))
roles = [
    ("SDET / Test Automation Engineer · General Motors", "Dec 2022 – Present · Austin, TX",
     ["Built end-to-end automation validating Google Gemini LLM responses and backend Java APIs.",
      "Drove a ~20% improvement in test authoring speed using GenAI-driven test generation.",
      "Owned AI-native QA strategy across web, API, and LLM-powered platform surfaces."]),
    ("SDET / Test Automation Engineer · Meijer", "Feb 2021 – Nov 2022 · Grand Rapids, MI",
     ["Led a team of 4 on end-to-end point-of-sale (POS) automation.",
      "Stood up CI/CD pipelines on AWS EC2, cutting the regression cycle by ~25%."]),
    ("SDET / Automation Developer · BBVA US Bank", "Dec 2018 – Feb 2021 · Birmingham, AL",
     ["Built a Spring MVC4 test-management application to organize and report test execution.",
      "Introduced parallel test execution on AWS, reducing the cycle by ~40%."]),
    ("Test Automation Engineer · Regions Bank", "Oct 2017 – Dec 2018 · Birmingham, AL",
     ["Led a team of 6 across mortgage web and mobile test automation.",
      "Ran accessibility testing with JAWS, WAVE, and WCAG 2.1 AA; automated with TOSCA."]),
    ("Automation Engineer · LexisNexis", "Dec 2016 – Oct 2017 · Raleigh, NC",
     ["Automated the legal research platform in C#/.NET.",
      "Built BDD suites with SpecFlow / Cucumber and NUnit."]),
]
for title, dt, bl in roles:
    E.append(Paragraph(title, role))
    E.append(Paragraph(dt, dates))
    for b in bl:
        E.append(Paragraph("• " + b, bullet))
    E.append(Spacer(1, 4))

E.append(Paragraph("Skills", h2))
skills = {
    "AI & GenAI": "LLM response validation, Google Gemini, GenAI test generation",
    "Testing Tools": "Selenium, Appium, Cypress, TOSCA, REST Assured, Postman",
    "Languages": "Java, C#, JavaScript, TypeScript, Python, SQL",
    "Frameworks": "Cucumber, SpecFlow, TestNG, JUnit, NUnit, Robot Framework, Spring Boot",
    "CI/CD & VCS": "Jenkins, GitHub Actions, AWS EC2, Docker, Git",
    "Performance": "JMeter, Gatling",
}
for k, v in skills.items():
    E.append(Paragraph(f"<b>{k}:</b> {v}", body))

E.append(Paragraph("Education", h2))
E.append(Paragraph("<b>M.S. Information Technology</b> — Murray State University (Dec 2016)", body))
E.append(Paragraph("<b>B.S. Mechanical Engineering</b> — Kakatiya University, India (Apr 2015)", body))

doc.build(E)
print("public/resume.pdf written")
