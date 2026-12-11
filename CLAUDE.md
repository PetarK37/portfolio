# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site for a full-stack developer. Single-page React app with sections (Hero, About, Skills, Experience, Projects, Contact), light/dark theme and smooth-scroll navigation. Design direction is "Paper + Lime": warm paper background, ink text, a lime highlighter accent, ink-bordered cards with hard offset shadows, and a subtle fade-up as the only motion.

**Live site:** www.petarkomordzic.com (GitHub Pages)

## Commands

- `npm run dev`: start the Vite dev server
- `npm run build`: TypeScript check + Vite production build
- `npm run lint`: ESLint across all files
- `npm run preview`: preview the production build locally
- `npm run cv`: build `public/files/Resume_PetarK.pdf` from `cv/resume.md` + `cv/style.css` (`scripts/build-cv.mjs`: marked → in-memory HTML → PDF via installed Edge/Chrome through playwright-core). Keep the CV plain and ATS-friendly: one column, Arial, black text, no decoration, one A4 page
- `npm run deploy`: rebuild the CV, build the site and deploy to GitHub Pages via gh-pages

## Architecture

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS 3

**Entry flow:** `main.tsx` (ThemeProvider) → `App.tsx` (Navbar + MainSection) → `pages/MainSection.tsx` (composes all sections)

**Key directories:**
- `src/components/layout/`: page sections (`HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`, `ProjectsSection`, `ContactSection`) and `Navbar` (desktop bar + mobile drawer, active section via IntersectionObserver)
- `src/components/ui/`: `Button` (+ `buttonClasses`), `Card`, `Sticker`, `SectionLabel`
- `src/context/ThemeContext.tsx`: light/dark mode via a class on `<html>`, persisted to localStorage (default light)
- `src/utils/constants.tsx`: skills (iconify icons + categories), `NAV_ITEMS`, `NAV_OFFSET`, `EMAIL`, `CV_PATH`
- `src/utils/experience.ts`: `JOBS` (the experience entries) and `COMPANY_COUNT` (distinct employers; a job with `employer` set counts under that company)
- `src/utils/helper.ts`: `getYearsOfExperience`
- `src/utils/motion.ts`: `fadeUp`, `staggerContainer`, `inViewProps` (the only animations)

Section content (projects, education) lives as arrays at the top of each section component.

**Styling:** Theme colors are CSS custom properties in `src/assets/styles/index.css` (`:root` for light, `.dark` for dark), mapped in `tailwind.config.js` (`accent`, `background`, `surface`, `text`, `text-secondary`, `ink`, `border`). The component classes `.card`, `.card-hover`, `.highlight` and `.chip` are also defined there. Never use lime (`accent`) as a text color on the light background; use it only as a background behind ink text.

**Fonts:** Bricolage Grotesque (`font-display`, headings), Geist (body), Geist Mono (`font-mono`, labels), loaded from Google Fonts in `index.html`.

**Libraries:** Framer Motion (fade-ins, mobile drawer), react-scroll (smooth scrolling), @iconify/react (icons).

## Deployment

GitHub Pages via the `gh-pages` package. The custom domain is configured in `public/CNAME`. Build output goes to `dist/`. SEO meta tags (OpenGraph, Twitter Card) are in `index.html`. The CV is served from `public/files/Resume_PetarK.pdf`.
