![Preview](https://raw.githubusercontent.com/FoORK-Lab/portfolio-image-import/refs/heads/main/portfolio_2025.jpg)
> Portfolio website for Karthik Lal — IT Manager, Certified Ethical Hacker, Full-Stack Developer, and AI Engineer.

## KARTHIK LAL - Personal Portfolio & Editorial Web Platform

![HitCount](https://komarev.com/ghpvc/?username=karthik558&style=flat-round&color=890F0D&label=PROJECT-VIEWS)
![Next.js](https://img.shields.io/badge/Next.js-16.2.11-black?style=flat-round&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-149ECA?style=flat-round&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=flat-round&logo=tailwind-css)

This repository contains the source code for [karthiklal.in](https://karthiklal.in), a multi-page editorial portfolio built with Next.js 16 (App Router), React 19, and TypeScript. It showcases enterprise IT management, cybersecurity, full-stack software, AI document intelligence projects, technical writing, and interactive stories.

## About

I am an IT Manager at The Indian Hotels Company Limited (IHCL) and a Certified Ethical Hacker based in Kerala, India. Over the past seven years, I have worked across hospitality IT, cybersecurity, full-stack development, and AI engineering using Python, Rust, and TypeScript.

## Key Features

- **Editorial Landing Experience**: Hero composition with scroll-linked orbit animation, dual capabilities marquee, liquid wave preloader, and a custom desktop reading-progress scrollbar (`PortfolioScrollbar`).
- **About & Principles**: Profile summary, career facts, core practice areas, and design principles.
- **Projects & Case Studies**: Filterable project showcase (`All`, `Web Development`, `Software Development`, `Extension Development`, `Security Tools`, `Custom Tools`) and dedicated project case study pages (`/projects`, `/projects/[id]`).
- **Services & Skills**: Expandable service offerings and interactive technical skill categories with tool breakdowns.
- **Career & Credentials Registry**: Filterable timeline combining professional experience and education alongside inspectable certifications (`All`, `Active`, `Archived`, and year filters).
- **Journal & Stories**: Live technical blog (`/blog`, `/blog/[id]`) with search, category filters, and reading progress, plus an interactive book-style stories reader (`/stories`, `/stories/[id]`).
- **Testimonials**: Client and colleague feedback deck with expandable view.
- **Contact**: Dedicated contact page (`/contact`) backed by an Edge API route (`/api/contact`) with Zod validation, honeypot protection, rate limiting, and Resend email delivery.
- **Legal & Compliance Pages**: Consistent editorial Privacy Policy (`/privacy-policy`), Cookie Policy (`/cookies`), and Terms of Service (`/terms`) pages.
- **Theme & Audio Controls**: Light/dark mode switching (`next-themes`) and optional subtle UI sound feedback.
- **SEO & Performance**: Structured JSON-LD metadata, dynamic sitemap (`/sitemap.ts`), WebP media assets, immutable cache headers for static media, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Tech Stack

### Core Frameworks & Languages
- **Next.js 16.2.11**: App Router, Turbopack, Edge runtime routes, and static/SSG generation.
- **React 19.2.0**: Server and Client Components.
- **TypeScript 5.8**: Strict type checking across pages, components, and API routes.

### Styling & UI
- **Tailwind CSS 3.4**: Utility-first styling paired with custom CSS editorial layout tokens in `app/globals.css`.
- **Radix UI Slot & CVA**: Accessible component primitives and variants.
- **Lucide React**: Iconography across navigation, registries, and actions.
- **Sonner**: Toast notifications.
- **clsx & tailwind-merge**: Conditional class composition.

### Animation & Scrolling
- **Framer Motion 12**: Reveal transitions, accordions, modals, and scroll-linked transforms.
- **Lenis**: Smooth scrolling on desktop with reduced-motion support.

### Validation, Email & Tooling
- **Zod**: Request payload validation for contact submissions.
- **Resend API**: Transactional email delivery with retry and timeout handling in `app/api/contact/route.ts`.
- **Next Themes**: Light and dark theme persistence.
- **Sharp**: Server-side image processing.
- **ESLint 9 & PostCSS**: Linting and CSS build pipeline.

## Quick Start

### Prerequisites
- Node.js 20+
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/karthik558/karthiklal.git
   cd karthiklal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create `.env.local` with the required keys (such as `RESEND_API_KEY` for contact form delivery).

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint across the repository
- `npm run typecheck` — Generate Next.js types and run TypeScript compiler checks
- `npm run check` — Run `lint`, `typecheck`, and `build`

## Project Structure

- `app/` — App Router pages, layouts, legal routes, API routes (`/api/contact`, `/api/health`, `/api/monitoring`), and `sitemap.ts`
- `components/` — Page sections, navigation, footer, preloader, custom scrollbar, story reader, and UI primitives
- `public/data/` — Structured JSON data for profile, projects, blogs, stories, experiences, education, certifications, skills, services, socials, and testimonials
- `lib/` — Static data loaders, sound effects, rate limiting, and utility helpers

## Contributing

Contributions, issues, and feature requests are welcome. Check the [issues page](https://github.com/karthik558/karthiklal/issues) to report bugs or suggest improvements.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Connect With Me

- **Website**: [karthiklal.in](https://karthiklal.in)
- **LinkedIn**: [linkedin.com/in/karthiklal](https://linkedin.com/in/karthiklal)
- **GitHub**: [github.com/karthik558](https://github.com/karthik558)
- **X**: [@_karthiklal](https://x.com/_karthiklal)

---

Built by [Karthik Lal](https://karthiklal.in)
