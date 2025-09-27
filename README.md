# BMP Frontend

Partner registration system for Bumper.

## What we're building

A clean, modern registration flow where potential partners can sign up and submit their information. Built with Next.js 15 and designed to be fast and user-friendly.

## Tech Stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, React Hook Form, Zod, Redux, Cypress, React Testing Library

## Project Structure

```
bmp-fe/
├── public/
│   ├── icons/              # SVG icons (logo, user, mail, etc.)
│   └── images/             # Static images (hero.png, mobile_app.png)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── favicon.ico
│   │   ├── globals.css     # Global styles & Tailwind
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   ├── ui/            # Reusable UI components
│   │   └── features/      # Feature-specific components
│   ├── api/
│   │   └── submissions/   # Registration API endpoints
│   ├── lib/
│   │   └── fonts.ts       # Font configurations (Open Sans + Anton)
│   └── __tests__/
│       ├── components/    # Component unit tests
│       └── e2e/          # Cypress E2E tests
├── eslint.config.mjs      # ESLint configuration
├── next.config.ts         # Next.js configuration
├── postcss.config.mjs     # PostCSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies & scripts
```

## Roadmap

### Phase 1: Foundation ✅

- [x] Project setup with Next.js 15
- [x] TypeScript configuration
- [x] Tailwind CSS 4 integration
- [x] Font system (Open Sans + Anton)

### Phase 2: Design System 🚧

- [ ] Color palette definition
- [ ] Component library setup
- [ ] Typography system
- [ ] Design tokens

### Phase 3: Registration Flow

- [ ] Multi-step form design
- [ ] Form validation
- [ ] API integration
- [ ] Success/error states

### Phase 4: Polish

- [ ] Animations & transitions
- [ ] Responsive design
- [ ] Performance optimization
- [ ] Testing

## Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run linting
```

## Recent Updates

_We'll track progress here as we build._
