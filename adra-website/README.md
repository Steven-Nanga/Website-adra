# ADRA — Applied Data and Research Advisory

A modern, professional website for ADRA, a data science, statistical consulting, and research advisory firm based in Malawi.

Built with **Next.js 14** (App Router), **Tailwind CSS**, and **TypeScript**.

## Project Structure

```
adra-website/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with Navbar & Footer
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles + Tailwind directives
│   │   ├── about/page.tsx      # About page
│   │   ├── services/page.tsx   # Services page
│   │   └── contact/page.tsx    # Contact page
│   └── components/
│       ├── Navbar.tsx           # Responsive navigation
│       ├── Footer.tsx           # Professional footer
│       ├── Hero.tsx             # Hero section
│       ├── AboutSection.tsx     # Home about section
│       ├── ServicesSection.tsx  # Home services cards
│       ├── WhyChooseUs.tsx      # Why choose ADRA section
│       ├── CallToAction.tsx     # CTA section
│       └── FadeIn.tsx           # Scroll-based fade-in animation
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Run Locally

```bash
# 1. Navigate to the project
cd adra-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Visit http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repository
4. Vercel auto-detects Next.js — click "Deploy"
5. Your site will be live in under a minute

No environment variables or special configuration required.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Animations:** CSS + Intersection Observer (no external libraries)
- **Deployment:** Vercel-ready
