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
│   │   ├── page.tsx        # Home page
│   │   └── register/       # Registration page
│   │       └── page.tsx    # Registration form
│   ├── components/
│   │   ├── ui/            # Reusable UI components (Button, Input, Select, etc.)
│   │   └── features/      # Feature-specific components
│   │       └── register-form/  # Modular registration form
│   │           ├── RegisterForm.tsx
│   │           ├── RegisterFormRenderer.tsx
│   │           ├── ServicesSelection.tsx
│   │           ├── register-form.schema.ts    # Zod validation
│   │           ├── register-form.types.ts     # TypeScript definitions
│   │           ├── register-form.config.ts    # Field configurations
│   │           └── index.ts                   # Barrel exports
│   ├── api/
│   │   └── submissions/   # Registration API endpoints (TODO)
│   ├── lib/
│   │   └── fonts.ts       # Font configurations (Open Sans + Anton)
│   └── __tests__/
│       ├── components/    # Component unit tests (TODO)
│       └── e2e/          # Cypress E2E tests (TODO)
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

### Phase 2: UI Components (COMPLETED)

#### Completed:

- [x] ~~Design system foundation (colors, fonts, spacing)~~
- [x] ~~Button CSS styling with data-variant system~~
- [x] ~~Input base styles with focus/error states~~
- [x] ~~Button React Component (CVA-based with variants)~~
- [x] ~~Input React Component (with validation states + icons)~~
- [x] ~~Select Component (autocomplete with keyboard navigation)~~
- [x] ~~CheckboxButton Component (custom design with error states)~~
- [x] ~~FormField Component (unified wrapper with validation)~~
- [x] ~~Label Component (with icon support)~~
- [x] ~~Message Component (error/success states)~~

### Phase 3: Registration Flow (PARTIALLY COMPLETED)

#### Completed:

- [x] ~~Form validation with Zod (all business rules implemented)~~
- [x] ~~React Hook Form integration~~
- [x] ~~Registration form page (/register)~~
- [x] ~~Complete validation rules (name, company, mobile, email, postcode, services)~~
- [x] ~~Real-time validation (onBlur + onSubmit)~~
- [x] ~~Error handling and visual feedback~~
- [x] ~~Modular form architecture (SOLID/DRY principles)~~

#### To Do:

- [ ] API endpoints (/api/submissions)
- [ ] Success/error handling for form submission
- [ ] Form persistence (localStorage)
- [ ] Submissions list page
- [ ] Company search functionality

### Phase 4: Polish & Testing

- [ ] Animations & transitions
- [ ] Responsive design review (mobile/desktop compliance)
- [ ] Performance optimization
- [ ] Unit tests (React Testing Library - min 20% coverage)
- [ ] E2E tests (Cypress - complete registration flow)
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

### **Completed - Registration Form System**

- **Complete Form Implementation**: Registration page with all validation rules
- **Advanced UI Components**: Select with autocomplete, CheckboxButton with error states
- **Modular Architecture**: Feature-based organization with SOLID/DRY principles
- **Validation System**: Zod schema with React Hook Form integration
- **Real-time Feedback**: Dynamic error states and smooth UX interactions

### **Current Priority - API & Backend**

- **Next Up**: POST /api/submissions endpoint for form data
- **Following**: GET /api/submissions for submissions list
- **Data Storage**: Local JSON file persistence (no database required)
- **Integration**: Connect form submission to backend API

### **Architecture Decisions Made**

- **Component Strategy**: CVA (Class Variance Authority) for type-safe styling
- **Form Pattern**: Uncontrolled components with React Hook Form
- **Validation Approach**: Schema-first with Zod driving TypeScript types
- **Code Organization**: Modular features with barrel exports
- **Error Handling**: Real-time validation with visual feedback
