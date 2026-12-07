# Eleonora Mesa: portfolio

My resume with the evidence attached: photos, diagrams of the tools I built, and how I thought about each problem.

- `/` is the neutral overview
- `/product` is the product lens (send to PM recruiters)
- `/engineering` is the engineering lens (send to SWE recruiters)
- Add `#<entry>` to open one role directly, e.g. `/product#akamai`

Built with [Astro](https://astro.build), deployed on Vercel. Every page is static; the contact form is one serverless function (`src/pages/api/contact.ts`) that sends through [Resend](https://resend.com).

## Editing content

Everything you'd edit lives in `src/content/`. You never need to touch the components.

| What | Where |
|---|---|
| Name, about text, contact details, homepage photo | `src/content/profile/profile.md` |
| A role or project | `src/content/entries/<name>.md` |
| Photos | `public/photos/<entry>/` |

### Add a role

Copy an existing file in `src/content/entries/`, rename it (the file name becomes the `#link`), and edit it:

```yaml
kind: role            # or: project
order: 1              # lower = higher on the page
company: Company name
role: Your title
dates: Jun 2027 – Aug 2027
headline:             # one line shown on the collapsed row
  neutral: ...
  product: ...        # optional: falls back to neutral
  engineering: ...    # optional
writeup:              # the full text (Markdown)
  neutral: |
    ...
diagrams:
  - title: How I approached it
    lens: product     # product (warm) | engineering (cool) | both
    steps:
      - { label: Noticed, text: "..." }
      - { label: Result, text: "..." }
photos:
  - { src: "/photos/company/team.jpg", alt: "Describe the photo", note: "handwritten note" }
```

### Add photos

1. Drop the image into `public/photos/<entry>/` (JPG or WebP, ideally under 500 KB).
2. Set its `src` in the entry file, e.g. `src: "/photos/akamai/team.jpg"`.
3. Any photo with an empty `src` shows a "photo coming soon" print.

For the homepage photo, set `photo:` in `src/content/profile/profile.md`.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build
npm run check    # type and content-schema check
```

## Deploying (one-time setup)

1. On [vercel.com](https://vercel.com), choose **Add New → Project** and import this repo. The Astro preset is detected automatically.
2. Name the project `eleonoramesa` to get `eleonoramesa.vercel.app`.
3. For the contact form, create a free [Resend](https://resend.com) account and an API key, then add two **Environment Variables** in Vercel:
   - `RESEND_API_KEY`: your Resend key
   - `CONTACT_TO_EMAIL`: the email address you signed up to Resend with (the free tier only delivers to that address)
4. Redeploy. Each push to `main` updates the live site, and other branches get preview URLs.
