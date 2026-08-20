# Energy YPMC Landing Page

A modern, single-page marketing site for the **Energy Young Professional Mentoring Circle (YPMC)** — a 3-month mentoring initiative for young professionals in the energy sector, powered by [Twee360](mailto:twee360ng@gmail.com).

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Lucide React](https://lucide.dev/) (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

Deploy easily to [Vercel](https://vercel.com):

```bash
npx vercel
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   ├── page.tsx            # Landing page (composes all sections)
│   ├── globals.css         # Tailwind + brand CSS variables
│   └── api/apply/route.ts  # Application form API endpoint
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, About, Program, Apply, etc.
│   └── ui/                 # Button, Card, SectionHeading
├── lib/constants.ts        # All site copy (edit here)
└── public/images/          # Brand assets (logo, faculty photos)
```

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Green | `#2EAD5E` | Primary accent, CTAs |
| Green Dark | `#006837` | Section backgrounds |
| Green Deep | `#004D25` | Hero gradient |
| Charcoal | `#2D2D2D` | Header, dark sections |
| Brown | `#3D2314` | Footer |
| Cream | `#F8FAF9` | Light section backgrounds |

## Application Form

The apply form submits to `/api/apply` which currently logs submissions server-side. To wire up email notifications, add a service like Resend or Formspree in `app/api/apply/route.ts`.

## Contact

**twee360ng@gmail.com**
