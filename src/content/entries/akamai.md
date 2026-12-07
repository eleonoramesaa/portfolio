---
kind: role
order: 2
company: Akamai Technologies
role: Software Engineering Intern
dates: May 2025 – Aug 2025
location: Remote / Boston, MA
stack: [Python, FastAPI, Svelte, PostgreSQL]

headline:
  neutral: Turned a 2-hour configuration change into under 30 minutes.
  product: Found the bottleneck in baseline config and cut turnaround by ~70%.
  engineering: A patch validation service on FastAPI, Svelte and PostgreSQL, used by 15+ engineers.

writeup:
  neutral: |
    Changing Akamai's baseline configuration was a manual, 2-hour process, and it slowed
    how fast changes could propagate across the network. I identified it as the critical
    bottleneck and scoped a full-stack automation tool that brought it under 30 minutes.

    At its core is an end-to-end patch validation workflow: automatic compatibility
    checks, rejection handling, and a centralized audit log with full change traceability.
    A team of 15+ engineers adopted it to ship baseline updates faster and more safely.
  product: |
    **Challenge.** Every baseline configuration change took about 2 hours of manual work,
    which capped how many changes engineering teams could push through.

    **Action.** I traced the delay to manual validation and scoped a tool around that one
    step. Checking compatibility automatically, rejecting bad patches with a reason, and
    logging every change made speed and safety the same feature.

    **Result.** Turnaround dropped ~70%, from 2 hours to under 30 minutes, and 15+
    engineers adopted the tool for their own config updates.
  engineering: |
    I built a **Svelte** front end where engineers submit a configuration patch. A
    **FastAPI** service runs compatibility checks against the current baseline. Patches
    that fail are rejected with the reason attached, and patches that pass move forward.

    Every decision lands in a **PostgreSQL** audit log, so any change can be traced back
    to who submitted it and why it passed. The result is a 2-hour manual process
    reduced to under 30 minutes, used by 15+ engineers.

diagrams:
  - title: How I approached it
    lens: product
    steps:
      - { label: Noticed, text: "Baseline config changes took ~2 hours by hand." }
      - { label: Diagnosed, text: "Manual validation was the bottleneck, not the change itself." }
      - { label: Scoped, text: "Automate validation end-to-end, with traceability built in." }
      - { label: Result, text: "Under 30 minutes · adopted by 15+ engineers." }
  - title: How the patch validator works
    lens: engineering
    steps:
      - { label: Svelte UI, text: "Engineer submits a configuration patch." }
      - { label: FastAPI, text: "Service checks compatibility against the baseline." }
      - { label: Decide, text: "Rejected with a reason, or accepted for rollout." }
      - { label: PostgreSQL, text: "Every decision written to a central audit log." }

photos:
  - { src: "", alt: "Photo from the Akamai internship", note: "summer '25" }
  - { src: "", alt: "Akamai intern event", note: "Boston visit" }
---
