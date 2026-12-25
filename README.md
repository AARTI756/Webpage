# Aarti Sakpal — Personal Developer Portfolio

A modern, responsive personal developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Clean Light Theme**: White and soft slate surfaces with navy/charcoal typography and restrained blue/violet accents.
- **Flagship & Complete Project Showcase** featuring **13 verified original projects** from `@AARTI756`, with category filtering, instant search, screenshot galleries, lightbox, and detailed project modals.
- **Live GitHub Public API Integration** with automatic fallback to verified local repository data if rate-limited.
- **Experience Timeline**, **Education**, **Certifications**, **Technical Skills**, and **Validated Contact Form** (`mailto:` composer).
- **Vercel-Ready Configuration** (`vercel.json` with SPA rewrites).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Customization

1. **Add Your Resume PDF**:
   Place your PDF at:
   `public/resume/Aarti_Sakpal_Resume.pdf`
2. **Add Your Profile Photo**:
   Place your image at `public/profile.jpg` (or import it in `src/components/Hero.tsx`) and replace the `<User />` placeholder block in `src/components/Hero.tsx`.
3. **Update Content or Projects**:
   - Personal info, experience, education, skills, certifications: `src/data/portfolio.ts`
   - Projects catalog: `src/data/projects.ts`

## Deploying to GitHub & Vercel

```bash
git init
git add .
git commit -m "Initial commit: Aarti Sakpal developer portfolio"
git branch -M main
git remote add origin https://github.com/AARTI756/<your-portfolio-repo>.git
git push -u origin main
```

Then import the repository in [Vercel](https://vercel.com/new):
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
