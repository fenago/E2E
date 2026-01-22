# Amicus AI Brand Identity Implementation Checklist

## Overview
This checklist outlines the 3-phase approach to implementing the Amicus AI brand identity and design system with full light/dark mode support.

---

## Phase 1: Foundation Setup
*Install dependencies and configure the core design system*

- [x] **1.1** Install Tailwind CSS, PostCSS, Autoprefixer
- [x] **1.2** Install DaisyUI plugin
- [x] **1.3** Install Framer Motion for animations
- [x] **1.4** Install Heroicons for icons
- [x] **1.5** Create `tailwind.config.js` with design tokens
  - [x] Primary colors (deep-navy → bright-teal gradient scale)
  - [x] Neutral colors (primary-text, medium-gray, light-gray, white, black)
  - [x] Functional colors (success, warning, error, info)
  - [x] Typography (font families, font sizes, line heights, font weights)
  - [x] Spacing scale (xs, sm, md, lg, xl, 2xl, 3xl)
  - [x] Border radius scale (sm, md, lg, xl, full)
- [x] **1.6** Configure PostCSS (`postcss.config.js`)
- [x] **1.7** Add Google Fonts to `index.html`
  - [x] Inter (weights: 300, 400, 500, 600, 700)
  - [x] DM Serif Display (weight: 400)
- [x] **1.8** Replace `index.css` with Tailwind directives + base styles

---

## Phase 2: Theme Configuration
*Set up light/dark mode with DaisyUI custom themes*

- [x] **2.1** Define `amicus-light` theme in tailwind config
  - [x] Primary: `#00796b` (Teal)
  - [x] Primary-focus: `#004d40` (Dark Teal)
  - [x] Primary-content: `#FFFFFF`
  - [x] Secondary: `#0a192f` (Deep Navy)
  - [x] Accent: `#00a99d` (Bright Teal)
  - [x] Neutral: `#0a192f`
  - [x] Base-100: `#FFFFFF`
  - [x] Base-200: `#f8f9fa` (Light Gray)
  - [x] Base-300: `#dee2e6`
  - [x] Base-content: `#0a192f`
  - [x] Success: `#28a745`
  - [x] Warning: `#ffc107`
  - [x] Error: `#dc3545`
  - [x] Info: `#17a2b8`

- [x] **2.2** Define `amicus-dark` theme in tailwind config
  - [x] Primary: `#00a99d` (Bright Teal)
  - [x] Primary-focus: `#00796b` (Teal)
  - [x] Primary-content: `#0a192f`
  - [x] Secondary: `#009384` (Sea Green)
  - [x] Accent: `#00a99d` (Bright Teal)
  - [x] Neutral: `#f8f9fa`
  - [x] Base-100: `#0a192f` (Deep Navy)
  - [x] Base-200: `#112240`
  - [x] Base-300: `#1d3a5f`
  - [x] Base-content: `#f8f9fa`
  - [x] Success: `#28a745`
  - [x] Warning: `#ffc107`
  - [x] Error: `#dc3545`
  - [x] Info: `#17a2b8`

- [x] **2.3** Create `ThemeContext.tsx` for theme state management
  - [x] Create context with `theme` state and `toggleTheme` function
  - [x] Export `useTheme` hook for consuming components

- [x] **2.4** Create `ThemeToggle.tsx` component
  - [x] Sun/Moon icon toggle
  - [x] Smooth transition animation
  - [x] Accessible (keyboard navigation, ARIA labels)

- [x] **2.5** Add theme detection (system preference)
  - [x] Check `prefers-color-scheme` media query on initial load
  - [x] Listen for system preference changes

- [x] **2.6** Persist theme choice to localStorage
  - [x] Save theme preference on change
  - [x] Load saved preference on app initialization
  - [x] Fall back to system preference if no saved value

- [x] **2.7** Wire up ThemeProvider in `Providers.tsx`

---

## Phase 3: Component Foundation & Utilities ✅
*Create reusable styles and base components*

### Typography Utilities
- [x] **3.1** Create typography utility classes
  - [x] `.heading-display` (64px, DM Serif Display)
  - [x] `.heading-1` (48px, DM Serif Display)
  - [x] `.heading-2` (40px, DM Serif Display)
  - [x] `.heading-3` (32px, DM Serif Display)
  - [x] `.heading-4` (24px, Inter Semibold)
  - [x] `.heading-5` (20px, Inter Semibold)
  - [x] `.heading-6` (16px, Inter Semibold)
  - [x] `.body-lg` (18px, Inter)
  - [x] `.body` (16px, Inter)
  - [x] `.body-sm` (14px, Inter)
  - [x] `.body-xs` (12px, Inter)
  - [x] `.caption` (12px, Inter, medium-gray)

### Brand Utilities
- [x] **3.2** Create brand gradient utility classes
  - [x] `.bg-brand-gradient` (primary gradient background)
  - [x] `.text-brand-gradient` (gradient text effect)
  - [x] `.border-brand-gradient` (gradient border)

### Button Variants
- [x] **3.3** Define button variants
  - [x] Primary (bright-teal bg, white text)
  - [x] Secondary (deep-navy bg, white text)
  - [x] Outline (transparent bg, teal border, teal text)
  - [x] Ghost (transparent bg, teal text, hover bg)
  - [x] Sizes: sm, md, lg

### Card Styles
- [x] **3.4** Define card component styles
  - [x] Default card (white bg, subtle shadow, rounded-lg)
  - [x] Elevated card (stronger shadow)
  - [x] Bordered card (border accent)
  - [x] Gradient border card

### Form Styles
- [x] **3.5** Define form input styles
  - [x] Text inputs
  - [x] Select dropdowns
  - [x] Textareas
  - [x] Checkboxes
  - [x] Radio buttons
  - [x] Focus states (teal glow)
  - [x] Error states (red border)
  - [x] Disabled states

### Component Structure
- [x] **3.6** Create `src/components/ui/` folder structure
  ```
  src/components/ui/
  ├── Button.tsx
  ├── Card.tsx
  ├── Input.tsx
  ├── Select.tsx
  ├── Badge.tsx
  ├── ThemeToggle.tsx
  └── index.ts (barrel export)
  ```

### Base Components
- [x] **3.7** Build `Button.tsx` component
  - [x] Props: variant, size, disabled, loading, icon, children
  - [x] Loading spinner state
  - [x] Icon support (left/right)
  - [x] IconButton and ButtonGroup sub-components

- [x] **3.8** Build `Card.tsx` component
  - [x] Props: variant, padding, children
  - [x] Header/body/footer slots
  - [x] StatCard sub-component

- [x] **3.9** Build `Input.tsx` component
  - [x] Props: label, error, helper text, icon
  - [x] Forwarded ref support
  - [x] Textarea, Checkbox, Radio, RadioGroup, Toggle sub-components

- [x] **3.10** Build `Select.tsx` component
  - [x] Props: options, placeholder, error, leftIcon
  - [x] NativeSelect alternative

- [x] **3.11** Build `Badge.tsx` component
  - [x] Multiple variants and sizes
  - [x] StatusBadge, CountBadge, PillBadge, BadgeGroup sub-components

### Verification
- [x] **3.12** Create a test/demo page to verify both themes
  - [x] Display all colors
  - [x] Display all typography variants
  - [x] Display all button variants
  - [x] Display card examples
  - [x] Display form elements
  - [x] Test theme toggle functionality
  - [x] Display badge examples

---

## Design Token Reference

### Colors
```
Primary Gradient: linear-gradient(to right, #0a192f, #004d40, #00796b, #00a99d)

Primary Scale:
- Deep Navy:   #0a192f
- Deep Pine:   #053338
- Dark Teal:   #004d40
- Teal:        #00796b
- Sea Green:   #009384
- Bright Teal: #00a99d

Neutrals:
- Primary Text: #0a192f
- Medium Gray:  #6c757d
- Light Gray:   #f8f9fa
- White:        #FFFFFF
- Black:        #000000

Functional:
- Success: #28a745
- Warning: #ffc107
- Error:   #dc3545
- Info:    #17a2b8
```

### Typography
```
Font Families:
- Headings: "DM Serif Display", serif
- Body: "Inter", sans-serif

Font Sizes:
- Display: 64px (4rem)
- H1: 48px (3rem)
- H2: 40px (2.5rem)
- H3: 32px (2rem)
- H4: 24px (1.5rem)
- H5: 20px (1.25rem)
- H6: 16px (1rem)
- Body: 16px (1rem)
- Body Small: 14px (0.875rem)
- Body XSmall: 12px (0.75rem)
- Caption: 12px (0.75rem)
```

### Spacing
```
- xs:  4px  (0.25rem)
- sm:  8px  (0.5rem)
- md:  16px (1rem)
- lg:  24px (1.5rem)
- xl:  32px (2rem)
- 2xl: 48px (3rem)
- 3xl: 64px (4rem)
```

### Border Radius
```
- sm:   2px  (0.125rem)
- md:   4px  (0.25rem)
- lg:   8px  (0.5rem)
- xl:   16px (1rem)
- full: 9999px
```

---

## Notes

- **Mobile-First:** All components should be built mobile-first, scaling up for larger screens
- **Accessibility:** Maintain WCAG AA contrast ratios, keyboard navigation, and screen reader support
- **Performance:** Use CSS custom properties for theme switching to avoid JS-heavy solutions
- **Reduced Motion:** Respect `prefers-reduced-motion` for all animations
