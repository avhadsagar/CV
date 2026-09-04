# Sagar Avhad — Resume Portfolio

Angular 21 personal resume/portfolio site for **Sagar Avhad**. Content is taken from the provided resume PDF. The layout uses a dark navy hero, bright blue accents, and light content cards.

## Prerequisites

- Node.js 20+
- npm 11+

## Install

```bash
npm install
```

## Run locally

```bash
npm start
```

Open [http://localhost:4200/](http://localhost:4200/).

## Production build

```bash
npm run build
```

SSR preview after a production build:

```bash
npm run serve:ssr:cv
```

## Where to place assets

### Profile photo

Replace the placeholder monogram with your photo:

1. Add a square image named `profile.jpg` (or `.png` / `.webp`) in:
   - `public/images/profile.jpg`
2. Update `profileImage` in `src/app/data/profile.data.ts` to `images/profile.jpg`.

### Resume / Download CV

The Download CV buttons use:

- `public/resume/Sagar-Avhad-Resume.pdf`

A copy also lives at `src/assets/resume/Sagar-Avhad-Resume.pdf`. To refresh the download file, replace both copies with your latest PDF, or keep `public/resume/` as the live download target (`cvPath` in `profile.data.ts`).

LinkedIn and GitHub are omitted because they are not on the provided resume.

## Contact form

The form uses Angular reactive validation. Submitting does **not** send email. Connect `ContactService.submit()` to an API later.

## Stack

- Angular 21, TypeScript, HTML5, CSS3
- Bootstrap 5 (layout)
- PrimeNG / PrimeIcons (form controls and icons)
