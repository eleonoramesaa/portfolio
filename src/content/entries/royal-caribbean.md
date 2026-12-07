---
kind: role
order: 1
company: Royal Caribbean Group
role: Product Management Intern, Technology Strategy
dates: Jun 2026 – Aug 2026
location: Miami, FL
stack: [Jira MCP, Claude Code, VS Code Copilot, Copilot Studio, Power Automate]

headline:
  neutral: Made AI agent tooling something 30+ project managers can install.
  product: An installable SDLC framework for 30+ PMs, and answers in seconds for 2 VPs.
  engineering: Packaged a Jira MCP integration into an IDE-agnostic agent toolkit.

writeup:
  neutral: |
    Agent tooling was growing project by project, and project status lived in inboxes.
    I scoped and delivered a Product Software Development Lifecycle framework that any of
    30+ project managers can install. It bundles a Jira MCP integration, an agent access
    matrix and skill files, and I verified it in both Claude Code and VS Code Copilot.

    I also set documentation and governance standards across 2 agents and 6+ workflows,
    which cut onboarding time by about half and let 3 in-flight projects adopt it
    mid-cycle. Separately, I built a Copilot Studio agent that answers natural-language
    questions about live project status for 2 VPs across 50+ active projects.
  product: |
    **Challenge.** Leaders dug through inboxes to learn where 50+ projects stood, and
    every team wired up AI agents its own way.

    **Action.** I scoped one framework instead of many one-offs. It's installable, works
    in any IDE, and ships with an access matrix so teams know which agent can touch what.
    I wrote the governance standards that make it adoptable by projects already in flight,
    not just new ones.

    **Result.** The framework is set for adoption by 30+ PMs, onboarding takes ~50% less
    time, 3 live projects adopted it mid-cycle, and 2 VPs get instant status answers
    instead of digging through email.
  engineering: |
    The framework packages a **Jira MCP integration**, an **agent access matrix** and
    **skill files** into one IDE-agnostic install, verified in Claude Code and VS Code
    Copilot.

    The status agent runs in **Copilot Studio**. A **Power Automate** pipeline feeds it live
    project data, so a VP can ask a question in plain language and get an answer drawn
    from 50+ active projects. I documented both under shared standards across 2 agents
    and 6+ workflows.

diagrams:
  - title: How I approached it
    lens: product
    steps:
      - { label: Noticed, text: "Status questions meant inbox digging; agent setups differed by team." }
      - { label: Scoped, text: "One installable framework instead of per-team one-offs." }
      - { label: Built, text: "Jira MCP + access matrix + skill files, IDE-agnostic." }
      - { label: Governed, text: "Standards across 2 agents and 6+ workflows." }
      - { label: Result, text: "~50% faster onboarding · 3 in-flight projects adopted." }
  - title: How the status agent works
    lens: engineering
    steps:
      - { label: Ask, text: "VP asks about project status in plain language." }
      - { label: Agent, text: "Copilot Studio agent interprets the question." }
      - { label: Pipeline, text: "Power Automate pulls live status across 50+ projects." }
      - { label: Answer, text: "An instant answer replaces manual inbox digging." }

photos:
  - { src: "", alt: "Photo from the Royal Caribbean internship", note: "summer '26" }
  - { src: "", alt: "Royal Caribbean office tour", note: "office tour" }
  - { src: "", alt: "Intern cohort", note: "the intern crew" }
---
