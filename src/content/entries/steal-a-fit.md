---
kind: project
order: 2
company: Steal a Fit
role: Roblox game · Solo builder
dates: 2026 · In development
stack: [Luau, Roblox Studio, DataStore, Python]

headline:
  neutral: A Roblox fashion game where you grab pieces off a runway and style your boutique.
  product: Designing a game loop and building it one tested stage at a time.
  engineering: Server-validated purchases, session-locked saves and rate-limited remotes.

writeup:
  neutral: |
    Steal a Fit is a Roblox game. Clothing pieces roll down a runway conveyor, players buy
    them, and they style mannequins in their own boutique to earn income. I'm building it
    in stages, each with its own test plan, and I did a compliance pass so paid random
    items show their odds before purchase.
  product: |
    I wanted a loop that's quick to learn and gives players a reason to come back: grab
    pieces off the runway, dress your mannequins, and earn income from finished sets.

    I build it in stages and test each one before starting the next. I also wrote the
    shop copy and odds disclosure to follow Roblox's rules for paid random items. The core
    loop is playable now across 8 themed boutiques, and I planned monetization into the
    design early.
  engineering: |
    The server validates every purchase, and a RemoteGuard module rate-limits requests
    from clients. Player progress saves through DataStore with session locking, so two
    servers can't overwrite the same player's data.

    Python scripts build the 60-piece catalog by querying the public Roblox catalog API.
    Every script in Studio is mirrored in git and checked against the repo by checksum
    after each sync.

diagrams:
  - title: The core loop
    lens: product
    steps:
      - { label: Drop, text: "Pieces roll down the runway conveyor." }
      - { label: Buy, text: "The player grabs a piece with Cash." }
      - { label: Style, text: "Dress mannequins and complete sets." }
      - { label: Earn, text: "Sets earn income for the next drop." }
  - title: How a purchase is checked
    lens: engineering
    steps:
      - { label: Client, text: "The player asks to buy a drop." }
      - { label: RemoteGuard, text: "Rate-limit and shape-check the request." }
      - { label: Server, text: "Validate price, ownership and Cash." }
      - { label: DataStore, text: "Save with a session lock." }

photos:
  - { src: "", alt: "Steal a Fit runway conveyor", note: "the runway" }
  - { src: "", alt: "Steal a Fit boutique", note: "boutique #1 (pink)" }
---
