# Shiv Raj — Personal Developer Portfolio

A futuristic, responsive, and performance-focused personal developer portfolio for **Shiv Raj** (Information Science Engineer, Full-Stack Developer & AI Enthusiast), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## 1. Project Overview

This portfolio showcases Shiv Raj's engineering background, technical stack, featured full-stack & AI projects, academic timeline, Infosys Springboard certifications, personal interests, and direct contact channels in a clean dark-navy glassmorphic interface.

---

## 2. Features

- **Centralized Configuration**: Personal info, social URLs, projects, skills, and education are stored in dedicated `src/data/` modules.
- **Futuristic Dark UI**: Deep navy background, subtle cyan/purple ambient glows, glassmorphism cards, animated particle canvas, and thin architectural grid.
- **Rich Motion & Accessibility**:
  - Framer Motion page entrances, staggered reveals, scroll progress indicator, magnetic buttons, interactive code workspace, and project detail modals.
  - Optional desktop-only smooth custom cursor (disabled on touch devices).
  - Full `prefers-reduced-motion` support via `<MotionConfig reducedMotion="user">` and CSS media queries.
  - Semantic HTML, keyboard navigation, Escape-to-close modals/menus, and visible focus states.
- **SEO & Metadata**: Dynamic Open Graph image (`src/app/opengraph-image.tsx`), SVG icon (`src/app/icon.svg`), Twitter cards, canonical URL support, and `Person` JSON-LD structured data.
- **Frontend-Ready Contact Form**: Ready to connect to **Resend** (via `/api/contact`), **Formspree**, or **Supabase Edge Functions** using environment variables—never fakes email delivery.

---

## 3. Technology Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter, Space Grotesk, Geist Mono (`next/font/google`)

---

## 4. Folder Structure

```text
.
├── public/
│   └── images/
│       └── projects/          # Add real project screenshots here
├── src/
│   ├── app/
│   │   ├── api/contact/       # Vercel serverless contact endpoint (env-based)
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx         # SEO metadata, fonts, JSON-LD, MotionProvider
│   │   ├── opengraph-image.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── AnimatedBackground.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Interests.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── MotionProvider.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectVisuals.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   ├── education.ts       # Education timeline & certifications
│   │   ├── portfolio.ts       # Central personal info, social links, bio, SEO
│   │   ├── projects.ts        # Projects, features & GitHub/Live URL placeholders
│   │   └── skills.ts          # Categorized skills without fake percentages
│   └── lib/
│       └── motion.ts          # Shared Framer Motion variants & easing
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 5. Installation

```bash
npm install
```

*(On Windows PowerShell if script execution is restricted, run `npm.cmd install`.)*

---

## 6. Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run production checks locally:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## 7. How to Edit Portfolio Information

All personal information, contact links, hero copy, about bio, and interests live in:

- `src/data/portfolio.ts`
- `src/data/skills.ts`
- `src/data/education.ts`

Update those files once and every component updates automatically.

---

## 8. How to Add Project URLs

Open `src/data/projects.ts` and locate the `TODO` comments inside each entry in `projectsData`:

```ts
// TODO: Insert real GitHub repository URL for Project 1
githubUrl: "https://github.com/shiv2118raj/your-repo",
// TODO: Insert real Live Demo URL for Project 1
liveUrl: "https://your-project.vercel.app",
```

Replace `"#"` with your real URLs.

---

## 9. How to Add Images

1. Place your project screenshots inside `public/images/projects/` (for example, `face-verification.png`).
2. Update the `image` property for that project in `src/data/projects.ts`:
   ```ts
   image: "/images/projects/face-verification.png"
   ```
3. You can also render `next/image` inside `src/components/ProjectCard.tsx` or `src/components/ProjectModal.tsx` if you want to display screenshots alongside or instead of the interactive SVG visuals.

---

## 10. Environment Variables

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

Available variables:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://shivraj.vercel.app`) |
| `RESEND_API_KEY` | Optional Resend API key for `/api/contact` |
| `CONTACT_TO_EMAIL` | Optional destination email override for `/api/contact` |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Optional Formspree endpoint if using Formspree instead of `/api/contact` |

Never commit `.env.local` or expose secret keys in client components.

---

## 11. GitHub Deployment

```bash
git init
git add .
git commit -m "feat: build Shiv Raj developer portfolio"
git branch -M main
git remote add origin https://github.com/shiv2118raj/portfolio.git
git push -u origin main
```

---

## 12. Vercel Deployment

### Option A: Vercel Dashboard (Recommended)
1. Push your repository to GitHub.
2. Go to [https://vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep the default Next.js build settings (`npm run build`).
4. Add environment variables (`NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY` or `NEXT_PUBLIC_FORMSPREE_ENDPOINT`).
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```
