# Portfolio: PROJECT.md

Last updated: 2026-12-28

What we are building and where it stands. General coding rules live in AGENTS.md. This file is about this site only. Update it when a decision changes.

## Goal

A single-page personal portfolio. A floating header jumps to each section. It works on mobile, tablet and desktop. One design system keeps the look consistent. The resume can be downloaded. A free contact form sends mail. Total running cost: zero.

## Out of scope (ask before adding)

- Separate About and Education sections (education is at the end of the Experience section; certifications and languages are in the resume PDF)
- Links to private or forked repos, and internal details of an employer's code
- Sidebar or navigation rail
- Blog, CMS, database, login
- Animation libraries, UI kits, icon packs

## Decisions

- Sections, in order: Hero, Experience, Projects, Skills, Contact.
- Experience: newest job first, like a resume. Each job has its role, company, period, two to four short points in plain words that start with a verb, and the tools used. No storytelling anywhere on the site. Education follows as short rows.
- Projects: each main project is a tile with a drawn picture (`public/projects/`), a short description, what it was built with and links to its GitHub repo. Only the strongest projects are shown, strongest first: no learning exercises. One link leads to the rest on GitHub.
- The site is dark by default. The header toggle switches to a light theme. The choice is kept in `localStorage` (`theme`) and set as `data-theme` on `<html>` by an inline script before first paint. `tokens.css` holds both values of each token (`light-dark()`), so components use tokens only.
- Header: a floating bar with the name on the left. Links to Experience, Projects, Skills and Contact, then the theme toggle and a resume button. Links and the resume button show from `md` up, and the link of the section on screen is lit. Below `md` the links collapse into a simple dropdown menu, with the theme toggle just before the menu button. No library.
- Hero: the name with the job title under it in the same size, plain color and muted, then two plain sentences (current work, then range and being open to roles), with no tech names, projects or highlighted words, the resume button, GitHub and LinkedIn links, and a row of facts. The photo is a head-and-shoulders portrait in a rounded tile, on the right at every size: beside the name on phones, beside the whole text from `md` up. It appears only here. All of it fits on one laptop screen. No slogan, no phone mock-up and no employer product.
- Skills: labelled rows, one per group.
- Footer: one quiet line with the name, what the site is built with and a link back to the top.
- Section ids: `hero`, `experience`, `projects`, `skills`, `contact`.
- Resume: `public/Siddharth-Resume.pdf`, linked with the `download` attribute.
- Audience: tech roles. The content and the resume PDF follow the Software Engineer resume.
- Design: follows Apple's product pages. Black and dark grey bands, large semibold type, rounded tiles, one blue for actions. Values live only in `app/tokens.css`. What each token is for is in `DESIGN.md`.
- Content is kept apart from UI. All visible text lives in `content/`: one file per section, plus `site.ts` for section ids, titles, nav order and UI labels.

## Folder structure

```
app/
  layout.tsx        fonts, metadata, header and footer
  page.tsx          only puts the sections in order
  globals.css       @import "tailwindcss" + @import "./tokens.css"
  tokens.css        every color, the font mapping and the animations
  icon.svg          SJ logo, browser tab icon
  apple-icon.tsx    180x180 home-screen PNG generated from icon.svg
  opengraph-image.tsx  1200x630 link preview image: name, title and location
  api/contact/route.ts  sends the contact form message by email (Resend)
components/
  Header.tsx        name + nav links (server)
  Footer.tsx        name, what the site is built with, back to top
  NavLinks.tsx      "use client", header links, lights the current section
  MobileMenu.tsx    "use client", open/close toggle only
  ThemeToggle.tsx   "use client", flips and stores the theme only
  RiseOnScroll.tsx  "use client", starts the entrance of each `rise-on-scroll` element
  ContactForm.tsx   "use client", form state and the POST to /api/contact
  Emphasis.tsx      muted text with *key phrases* in the main text color
  Section.tsx       section shell with its heading
  RecordRow.tsx     one label and value row (Skills)
  Button.tsx        accent / quiet buttons (+ buttonVariants for links)
  TextLink.tsx      ink link with an accent underline, optional external
  Field.tsx         labelled input or textarea
  sections/
    Hero.tsx
    Experience.tsx
    Projects.tsx
    Skills.tsx
    Contact.tsx
content/
  site.ts           section ids, titles, nav order, UI labels
  profile.ts
  experience.ts     jobs and degrees
  projects.ts       projects and their links
  skills.ts
  contact.ts        contact note, form labels, status messages and field length limits
public/
  projects/         one picture per main project (SVG, 800x500)
  siddharth-portrait.webp  hero photo in soft color on a dark grey background (680x850)
  Siddharth-Resume.pdf
  favicon.ico       fallback for direct /favicon.ico requests; kept out of app/ so icon.svg is the only advertised tab icon (rebuild from the apple-icon PNG if the logo changes)
```

## Content files

Types live in the same file as the data.

```ts
// content/profile.ts
type Link = { label: string; href: string; sections: ("hero" | "contact")[] };
type Profile = {
  name: string;
  title: string;
  description: string; // short line for search results and link previews
  location: string;
  email: string;
  links: Link[];
  photoPath: string;
  photoAlt: string;
  resumePath: string;
  resumeLabel: string;
};
type Fact = { label: string; value: string };
// also exports intro and facts

// content/experience.ts
type Job = { role: string; company: string; period: string; points: string[]; tools: string[] };
type Degree = { name: string; school: string; period: string };

// content/projects.ts
type Project = { name: string; text: string; built: string[]; image: string; links: Link[] };

// content/skills.ts
type SkillGroup = { label: string; items: string[] };

// content/site.ts
type Section = { id: string; title: string }; // hero has an id only
// exports: sections, navSections (nav order), ui (menu, theme, resume, education and footer labels)

// content/contact.ts
type ContactContent = {
  note: string;
  form: {
    name: string; email: string; message: string; submit: string;
    sending: string; success: string; error: string;
  };
};
// also exports contactLimits: the longest accepted name, email and message
```

## Site rules

- `page.tsx` only composes sections. No logic or text in it.
- Each section reads from its own content file. No hardcoded text in components: headings, labels, button text and aria labels all come from `content/`.
- Repeated UI patterns are shared components (`Section`, `RecordRow`, `Button`, `TextLink`, `Field`). Use them instead of repeating their classes.
- Sections do not import each other.
- Contact details are written once, in `profile.ts`. Hero and Contact both read from there. Each link lists the sections it appears in: Hero shows GitHub and LinkedIn, Contact shows the email address, LinkedIn and Instagram.
- Section ids, titles and the nav order are defined once in `content/site.ts`. The header, mobile menu and sections all read them.
- Smooth scrolling is CSS only (off for `prefers-reduced-motion`). Each section's top padding is taller than the floating header, so it never covers a title.
- `public/Siddharth-Resume.pdf` is updated by hand when the content files change.
- Contact form: posts to the route handler `app/api/contact/route.ts`, which sends mail through the Resend API (plain `fetch`, no SDK). It sends from Resend's test sender `onboarding@resend.dev` to the address in `profile.ts`, with the visitor's email as reply-to. The test sender only delivers to the email the Resend account was created with, so that must be the `profile.ts` address. The only secret is `RESEND_API_KEY`, set in `.env.local` locally and in the Vercel environment variables. The form has a hidden spam field (`website`, checked on the server) and shows success and error states. Field lengths are capped by `contactLimits` in `content/contact.ts`, in the form and again on the server.
- Link previews: `app/layout.tsx` sets the page title (name and title), the short `description` from `profile.ts`, and the Open Graph and Twitter tags. `app/opengraph-image.tsx` draws the preview image. Absolute URLs use the `VERCEL_PROJECT_PRODUCTION_URL` variable that Vercel sets.
- Hosting: Vercel (free Hobby plan), deployed from GitHub. `next.config.ts` sets the security headers.

## Done checklist

- [ ] Looks right at phone, tablet and desktop widths
- [x] Every header link scrolls to the right section
- [x] Mobile menu opens, closes and is usable by keyboard
- [ ] Resume downloads
- [ ] Contact form delivers a real test email
- [ ] No hardcoded colors or sizes outside `tokens.css`
- [x] `npm run lint` and `npm run build` pass
- [ ] Deployed to Vercel and checked on a real phone
