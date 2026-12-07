---
kind: role
order: 2
company: Akamai Technologies
role: Software Engineering Intern
dates: May 2025 – Aug 2025
location: Remote / Boston, MA
stack: [Python, FastAPI, Svelte, PostgreSQL]

headline:
  neutral: Cut a 2-hour configuration change to under 30 minutes.
  product: Found what slowed baseline config changes and cut turnaround by about 70%.
  engineering: A patch validation service on FastAPI, Svelte and PostgreSQL, used by 15+ engineers.

writeup:
  neutral: |
    Changing Akamai's baseline configuration took about 2 hours of manual work, which
    slowed how fast changes reached the network. I scoped a full-stack tool to automate
    it, and the same change now takes under 30 minutes.

    The tool checks each patch for compatibility, sends back the ones that fail with a
    reason, and records every decision in a central audit log so any change can be traced.
    A team of 15+ engineers adopted it for their baseline updates.
  product: |
    Each baseline configuration change took about 2 hours by hand, which limited how many
    changes the engineering teams could get through.

    I traced most of the delay to manual validation and built the tool around that step.
    It checks compatibility automatically, returns bad patches with a reason, and logs
    every change, so engineers move faster and can still see exactly what changed.

    Turnaround dropped about 70%, from 2 hours to under 30 minutes, and 15+ engineers
    adopted the tool.
  engineering: |
    Engineers submit a configuration patch through a Svelte front end. A FastAPI service
    checks it against the current baseline. A patch that fails is rejected with the reason
    attached; one that passes moves on to rollout.

    Every decision is written to a PostgreSQL audit log, so you can trace any change back
    to who submitted it and why it passed. The process went from 2 hours of manual work to
    under 30 minutes, and 15+ engineers use it.

diagrams:
  - title: How I approached it
    lens: product
    steps:
      - { label: Noticed, text: "A baseline config change took about 2 hours by hand." }
      - { label: Diagnosed, text: "Most of that time went to validating the change." }
      - { label: Scoped, text: "Automate validation, from submission to audit log." }
      - { label: Result, text: "Under 30 minutes, adopted by 15+ engineers." }
  - title: How the patch validator works
    lens: engineering
    steps:
      - { label: Svelte UI, text: "An engineer submits a configuration patch." }
      - { label: FastAPI, text: "The service checks compatibility with the baseline." }
      - { label: Decide, text: "Rejected with a reason, or accepted for rollout." }
      - { label: PostgreSQL, text: "Every decision goes into a central audit log." }

photos:
  - { src: "", alt: "Photo from the Akamai internship", note: "summer '25" }
  - { src: "", alt: "Akamai intern event", note: "Boston visit" }
---
