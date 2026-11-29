# Hruturaj Vartak - Mechanical Design Portfolio

A comprehensive portfolio showcasing mechanical engineering expertise, structural design projects, and leadership achievements in heavy machinery and construction equipment.

## 🏗️ About

This portfolio demonstrates 15+ years of experience in mechanical design, structural analysis, and engineering leadership. It features real-world projects including excavator frame designs, ergonomic studies, topology optimization, and IoT-enabled digital twin systems.

## 🚀 Case Studies

The site presents three in-depth case studies (content in `src/data/caseStudies.ts`):

1. **Structural Optimization of a 15.5-Ton Reduced Tail-Swing Excavator:** 12% lower frame weight, 25% lower overall peak stress.
2. **Structural Development and Validation of a 3.5-Ton Zero Tail-Swing Excavator:** about 92% FEA-to-test correlation, 1,000+ durability test cycles, 40% fewer subsystem failures.
3. **Loading Auger Failure:** a manufacturing-focused root-cause fix that reduced field failures 61%.

## 🎯 Core Competencies

- **Full Lifecycle Design**: Concept to launch (CAD, prototyping, testing, documentation)
- **Advanced CAD Tools**: Creo, SolidWorks, NX
- **Structural Analysis**: FEA, topology optimization, material selection
- **Standards & Compliance**: ISO 5006, ISO 3471, ISO 3449, ISO 10262, ISO 12117-2
- **Leadership**: Managing 12+ engineer teams across continents
- **Innovation**: 2 patents granted, digital twin implementation

## 🏆 Proven Results

- **15+ years** structural design & FEA expertise
- **15% weight savings** via topology optimization
- **92% prediction accuracy** for structural fatigue/failures
- **30% reduction** in downtime through IoT monitoring
- **6 weeks → 2 weeks** prototyping lead time reduction
- **15% higher** operator satisfaction scores

## 🛠️ Technical Skills

### CAD & Design
- Creo, SolidWorks, NX
- 3D modeling and assembly design
- Sheet metal design and manufacturing
- Casting and fabrication design

### Analysis & Simulation
- Finite Element Analysis (FEA)
- Static, modal, and fatigue analysis
- Topology optimization
- Material selection and testing

### Emerging Technologies
- IoT sensor integration
- Digital twin development
- Predictive maintenance systems
- Additive manufacturing

## 📱 Portfolio Features

- **Responsive Design**: Optimized for all devices
- **Modern UI/UX**: Clean, professional interface
- **Dark Mode Support**: Automatic and manual theme switching
- **Accessibility**: WCAG compliant with focus states and reduced motion support
- **Print Optimized**: Professional printing layouts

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

## 🎨 Design System

The portfolio uses a modern design system with:
- **Color Palette**: Professional engineering theme with steel blues and copper accents
- **Typography**: Clean, readable fonts optimized for technical content
- **Spacing**: Consistent spacing system using CSS custom properties
- **Responsive**: Mobile-first approach with breakpoints at 480px, 768px, and 1024px
- **Accessibility**: High contrast ratios and focus indicators

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: 768px - 1024px
- **Large Desktop**: > 1024px

## 🌙 Theme Support

- **Light Mode**: Default professional theme
- **Dark Mode**: Automatic system preference detection
- **Manual Toggle**: Data attribute switching support

## 📄 Print Styles

Optimized for professional printing with:
- Clean backgrounds
- Proper page breaks
- Optimized typography
- Removed shadows and animations


## 📜 License

This project is for portfolio purposes. All content and designs are original work.

## 🙏 Acknowledgments

Special thanks to the engineering teams and leaders who provided testimonials and supported the projects featured in this portfolio.


*Last updated: January 2025*
