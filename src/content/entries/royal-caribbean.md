---
kind: role
order: 1
company: Royal Caribbean Group
role: Product Management Intern, Technology Strategy
dates: Jun 2026 – Aug 2026
location: Miami, FL
stack: [Jira MCP, Claude Code, VS Code Copilot, Copilot Studio, Power Automate]

headline:
  neutral: Made our AI agent tooling installable for 30+ project managers.
  product: An SDLC framework 30+ PMs can install, and instant status answers for 2 VPs.
  engineering: Packaged a Jira MCP integration into an agent toolkit that works in any IDE.

writeup:
  neutral: |
    Teams were setting up AI agents one project at a time, and project status lived in
    people's inboxes. I scoped and delivered a Product Software Development Lifecycle
    framework that 30+ project managers are set to adopt. It bundles a Jira MCP
    integration, an agent access matrix and skill files, and I tested it in both Claude
    Code and VS Code Copilot.

    I also wrote the documentation and governance standards for 2 agents and 6+ workflows.
    They cut onboarding time by about half and let 3 projects that were already underway
    adopt the framework mid-cycle. My other project was a Copilot Studio agent that
    answers plain-language questions about live project status, so 2 VPs can check on any
    of 50+ active projects without searching email.
  product: |
    Leaders were digging through email to find out where 50+ projects stood, and each
    team set up its AI agents differently.

    I scoped a single framework that anyone can install in any IDE. It comes with an
    access matrix that spells out which agent can touch what, plus governance standards
    written so projects already in progress could adopt it mid-cycle.

    It's set to roll out to 30+ PMs. Onboarding takes about half as long, 3 projects
    adopted it mid-cycle, and 2 VPs now get status answers right away instead of searching
    their inbox.
  engineering: |
    The framework packages a Jira MCP integration, an agent access matrix and skill files
    into one install that works in any IDE. I verified it in Claude Code and VS Code
    Copilot.

    The status agent runs in Copilot Studio, and a Power Automate pipeline feeds it live
    data from 50+ active projects, so a VP can ask a question in plain language and get a
    current answer. I documented both under the shared standards for 2 agents and 6+
    workflows.

diagrams:
  - title: How I approached it
    lens: product
    steps:
      - { label: Noticed, text: "Status questions meant digging through inboxes, and each team set up agents its own way." }
      - { label: Scoped, text: "One framework anyone can install." }
      - { label: Built, text: "Jira MCP, access matrix and skill files, for any IDE." }
      - { label: Governed, text: "Standards for 2 agents and 6+ workflows." }
      - { label: Result, text: "Onboarding about 50% faster; 3 in-flight projects adopted it." }
  - title: How the status agent works
    lens: engineering
    steps:
      - { label: Ask, text: "A VP asks about project status in plain language." }
      - { label: Agent, text: "The Copilot Studio agent interprets the question." }
      - { label: Pipeline, text: "Power Automate pulls live status across 50+ projects." }
      - { label: Answer, text: "The VP gets an answer without searching email." }

photos:
  - { src: "", alt: "Photo from the Royal Caribbean internship", note: "summer '26" }
  - { src: "", alt: "Royal Caribbean office tour", note: "office tour" }
  - { src: "", alt: "Intern cohort", note: "the intern crew" }
---
