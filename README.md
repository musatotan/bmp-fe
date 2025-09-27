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

### ✅ Phase 1: Foundation (COMPLETED)

- [x] ~~Project setup with Next.js 15~~
- [x] ~~TypeScript configuration~~
- [x] ~~Tailwind CSS 4 integration~~
- [x] ~~Install Open Sans font~~
- [x] ~~Install Anton font~~
- [x] ~~Configure font variables~~
- [x] ~~Setup font loading optimization~~
- [x] ~~Brand colors definition (5 exact colors from Figma)~~
- [x] ~~CSS variables + Tailwind theme integration~~
- [x] ~~Button base styles with variants (primary/secondary)~~
- [x] ~~Button states (default/hover/active)~~

### 🚧 Phase 2: UI Components (IN PROGRESS)

#### Completed:

- [x] ~~Design system foundation (colors, fonts, spacing)~~
- [x] ~~Button CSS styling with data-variant system~~
- [x] ~~Input base styles with focus/error states~~

#### To Do:

- [ ] **Button React Component** (convert CSS to reusable component)
- [ ] **Input React Component** (with error/success states + icons)
- [ ] **Form Component** (wrapper with validation)
- [ ] **Layout Components** (Header, Container)
- [ ] **Card Components** (for registration steps)
- [ ] **Icon System** (SVG components from public/icons)

### 📋 Phase 3: Registration Flow

- [ ] Multi-step form design
- [ ] Form validation with Zod
- [ ] React Hook Form integration
- [ ] API endpoints (/api/submissions)
- [ ] Success/error handling
- [ ] Progress indicator
- [ ] Form persistence (localStorage)

### 🎨 Phase 4: Polish & Testing

- [ ] Animations & transitions
- [ ] Responsive design (mobile-first)
- [ ] Performance optimization
- [ ] Unit tests (React Testing Library)
- [ ] E2E tests (Cypress)
- [ ] Accessibility audit
- [ ] SEO optimization

## Development

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run linting
```

## Recent Updates

### ✅ **Completed - Phase 1 Foundation**

- **Font System**: Next.js Google Fonts optimization with Open Sans + Anton
- **Design System**: 5 exact brand colors from Figma (#FF733C, #32BE50, #5A698C, #1B1B1B, #FFFFFF)
- **Tailwind Integration**: CSS variables + @theme inline for critical CSS
- **Button Styles**: Complete variant system (primary/secondary) with hover/active states
- **Input Styles**: Base styling with focus states and ring effects

### 🚧 **Current Work - Phase 2 Components**

- **Next Up**: Convert CSS button styles to React Button component
- **Input Component**: Add error/success states with SVG icons from public/icons
- **Design Approach**: React components > CSS-only styling for better maintainability

### 🎯 **Architecture Decisions Made**

- **Styling Strategy**: Tailwind utilities + CSS variables (not pure CSS variables)
- **Component Pattern**: data-variant attributes for state management
- **Font Loading**: Next.js built-in optimization (no separate tailwind.config needed)
- **Color System**: CSS variables for JS access + Tailwind classes for components
