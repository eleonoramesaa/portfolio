---
kind: project
order: 1
company: WatchTower
role: IoT Baseline & Anomaly Detection · Project Manager
dates: Sep 2025 – Dec 2025
link: { label: GitHub, href: "https://github.com/eleonoramesaa/WiCyS-WatchTower" }
stack: [Python, Nmap, SQL, JavaScript, HTML/CSS]

headline:
  neutral: Led a team of 8 building an IoT anomaly detector.
  product: Led 8 people through 5 sprints to a working security tool.
  engineering: Baseline device behavior with Nmap and Python, then flag what drifts.

writeup:
  neutral: |
    I led a team of 8 building an IoT security tool that learns each device's normal
    behavior and flags anomalies. It uses Python, Nmap and SQL, with a JavaScript
    dashboard that shows traffic and risk scores for 6+ devices. I ran the project over 5
    sprints, coordinating tasks and mentoring teammates.
  product: |
    You can't tell an IoT device is acting strangely until you know what normal looks
    like for it, so the tool records a baseline for each device first.

    I led a team of 8 through 5 sprints, coordinating tasks and mentoring teammates. We
    finished with a working tool that tracks device behavior and shows risk scores for 6+
    devices.
  engineering: |
    Nmap scans feed Python scripts that build a behavioral baseline for each device and
    store it in SQL. Each new scan is compared with that baseline to flag anomalies and
    compute risk scores, and a JavaScript/HTML/CSS dashboard shows the results for 6+
    devices.

diagrams:
  - title: How the team ran
    lens: product
    steps:
      - { label: Team, text: "A team of 8." }
      - { label: Plan, text: "5 sprint cycles." }
      - { label: Support, text: "Task coordination and mentoring each sprint." }
      - { label: Ship, text: "A working dashboard covering 6+ devices." }
  - title: How detection works
    lens: engineering
    steps:
      - { label: Nmap, text: "Scan devices on the network." }
      - { label: Python, text: "Build a behavior baseline for each device." }
      - { label: SQL, text: "Store baselines and scan history." }
      - { label: Compare, text: "Flag drift and score risk." }
      - { label: Dashboard, text: "Show traffic and risk scores in JS/HTML/CSS." }

photos:
  - { src: "", alt: "WatchTower dashboard screenshot", note: "the dashboard" }
  - { src: "", alt: "WatchTower team", note: "team of 8" }
---
