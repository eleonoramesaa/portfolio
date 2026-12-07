---
kind: project
order: 1
company: WatchTower
role: IoT Baseline & Anomaly Detection · Project Manager
dates: Sep 2025 – Dec 2025
link: { label: GitHub, href: "https://github.com/eleonoramesaa/WiCyS-WatchTower" }
stack: [Python, Nmap, SQL, JavaScript, HTML/CSS]

headline:
  neutral: Led a team of 8 to build an IoT anomaly detector.
  product: Led 8 people through 5 sprints to a working security tool.
  engineering: Baseline device behavior with Nmap and Python, then flag what drifts.

writeup:
  neutral: |
    I led a team of 8 building an IoT security tool that learns each device's normal
    behavior and flags anomalies. It uses Python, Nmap and SQL, with a JavaScript
    dashboard that shows traffic and risk scores across 6+ devices. I ran the project
    across 5 sprint cycles, coordinating tasks and mentoring teammates.
  product: |
    **Challenge.** IoT devices are hard to watch. Without a baseline, "abnormal" means
    nothing.

    **Action.** I led 8 people through 5 sprints: I broke the work into tasks, kept
    everyone unblocked, and mentored newer teammates.

    **Result.** A working tool that baselines device behavior and visualizes risk across
    6+ devices.
  engineering: |
    **Nmap** scans feed **Python** scripts that build a behavioral baseline per device and
    store it in **SQL**. New scans are compared against that baseline to flag anomalies
    and compute risk scores, which a **JavaScript/HTML/CSS** dashboard visualizes across
    6+ devices.

diagrams:
  - title: How the team ran
    lens: product
    steps:
      - { label: Team, text: "8 people, mixed experience." }
      - { label: Plan, text: "5 sprint cycles with clear task owners." }
      - { label: Support, text: "Mentoring and unblocking each sprint." }
      - { label: Ship, text: "Working dashboard across 6+ devices." }
  - title: How detection works
    lens: engineering
    steps:
      - { label: Nmap, text: "Scan devices on the network." }
      - { label: Python, text: "Build a per-device behavior baseline." }
      - { label: SQL, text: "Store baselines and scan history." }
      - { label: Compare, text: "Flag drift and score risk." }
      - { label: Dashboard, text: "Traffic and risk scores in JS/HTML/CSS." }

photos:
  - { src: "", alt: "WatchTower dashboard screenshot", note: "the dashboard" }
  - { src: "", alt: "WatchTower team", note: "team of 8" }
---
