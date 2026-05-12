# ASCEND Website Redesign (Next.js)

This project is a Next.js (App Router) redesign of ASCEND Clinical Research with a refreshed UI/UX, reusable flip cards, and a consolidated Careers experience.

## Routes

- `/` - Home
- `/our-team` - Team profiles with flip-card details
- `/expertise-therapy-areas` - Expertise overview and therapy-area flip cards
- `/join-a-trial` - Participant registration CTA and therapy area highlights
- `/careers` - New careers hub with expandable role listings

## Component Structure

- `components/layout/Header.tsx` - Sticky navigation and join-trial CTA
- `components/layout/Footer.tsx` - Contact details and social links
- `components/ui/Section.tsx` - Reusable content section wrapper
- `components/ui/FlipCard.tsx` - Accessible, interactive flip cards
- `components/ui/RoleAccordion.tsx` - Expand/collapse role details on careers page

## Content Sources

- `data/siteContent.ts` - Shared content for home, team, expertise, and trial pages
- `data/careers.ts` - Consolidated role content and links from legacy career pages

## Brand Assets

- `public/logo.png` - Main site logo
- `app/globals.css` - Global design tokens and styling using provided brand palette

## Getting Started

```bash
npm install
npm run dev
```
