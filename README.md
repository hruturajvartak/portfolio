# Hruturaj (Raj) Vartak: Engineering Portfolio

Source for https://hruturajvartak.github.io/portfolio/

## About

16+ years of engineering and product development experience across construction equipment, agricultural machinery and structural systems, at Zoomlion Heavy Industries North America, John Deere Harvester Works, CNH Industrial, AGCO and Facade India Testing. At Zoomlion, led a 12-person team of engineers, designers and an FEA analyst across the US and China, responsible for structural development of excavators and compact equipment.

## Site sections

Hero, professional profile, professional experience, featured engineering case studies, engineering leadership, additional technical projects, technical and leadership competencies, patents, education and certifications, and contact.

## Case studies

Content lives in `src/data/caseStudies.ts`.

1. **Structural optimization of a 15.5-tonne reduced tail-swing excavator:** modular three-section frame architecture; 12% lower upper-frame weight and 25% lower peak stress than the baseline design, in analysis. Commercial field launch had not occurred before departure.
2. **Loading auger failure (John Deere):** investigation of 63 augers with failures at approximately 400–800 operating hours; insufficient weld root penetration identified as the underlying manufacturing deficiency; corrective actions resulted in a 61% reduction in reported failures.
3. **Structural development and validation of a 3.5-tonne zero tail-swing excavator:** about 92% agreement between FEA and strain measured on the prototype boom and stick, 1,000+ prototype loading cycles in structural durability evaluation, and about 40% fewer subsystem failures after corrective actions.

## Patents

- US11603643B2: Combination Tie Down Lug and Step Riser
- US11886218B2: One-Handed Joystick for Cranes

## 🚀 Getting Started

Built with React, TypeScript and Vite.

```bash
npm ci
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

### Contact form (optional)
The contact form stores messages in Supabase. Create a `.env` file with:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Without these the site still works; the form just shows a "not configured" message.

### Deployment
Pushing to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. In the repository settings, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
To enable the contact form in production, add `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` as repository secrets.

## 📁 Project Structure

```
├── index.html              # Vite entry HTML
├── src/
│   ├── components/         # Page sections (Hero, Projects, Contact, ...)
│   ├── data/content.ts     # Portfolio content
│   ├── hooks/              # Scroll / active-section hooks
│   ├── lib/supabase.ts     # Optional Supabase client
│   └── styles/global.css
├── public/images/          # Profile photo and project images
├── supabase/migrations/    # contact_messages table
└── .github/workflows/      # GitHub Pages deploy
```

## Design system

- **Typography:** Inter (primary), Manrope (metrics), IBM Plex Mono (technical text)
- **Palette:** pale sage background, deep forest ink, forest-green accent, chartreuse highlights
- **Responsive:** single-column layouts below 860px; checked at desktop, tablet and phone widths

## License

Content and images © Hruturaj Vartak. Proprietary employer information has been omitted.

*Last updated: November 2026*
