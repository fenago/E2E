# Amicus AI Landing Page - Implementation Checklist

## Overview
This checklist breaks down the PRD implementation into 7 phases, progressing from foundational layout to polish and optimization.

---

## Phase 1: Layout & Navigation Foundation ✅
*Set up the page structure, navigation, and footer*

### Navigation Bar
- [x] **1.1** Create `Navbar.tsx` component
  - [x] Fixed/sticky header with z-index 1000
  - [x] 80px height desktop, 64px mobile
  - [x] Max-width 1440px, centered
- [x] **1.2** Implement navigation elements
  - [x] Logo (left-aligned, clickable to home)
  - [x] Primary links: Features, Pricing, Testimonials, Resources
  - [x] Secondary actions: "Schedule a Demo" (primary CTA), "Sign In" (text link)
- [x] **1.3** Responsive behavior
  - [x] Desktop: Horizontal navigation
  - [x] Mobile: Hamburger menu with slide-out drawer
- [x] **1.4** Scroll behavior
  - [x] Transparent on hero section
  - [x] Transition to solid `light-gray` background with shadow after scroll

### Footer
- [x] **1.5** Create `Footer.tsx` component
  - [x] 5-column layout desktop, single column mobile
  - [x] Background: `deep-navy`, Text: `white`
- [x] **1.6** Footer content sections
  - [x] Column 1: Logo, tagline, social icons, copyright
  - [x] Column 2: Product links (Features, Pricing, Integrations, Security)
  - [x] Column 3: Resources (Blog, Case Studies, Help Center)
  - [x] Column 4: Company (About Us, Contact, Careers)
  - [x] Column 5: Legal (Privacy Policy, Terms of Service)

### Page Layout
- [x] **1.7** Create `LandingPage.tsx` with section structure
- [x] **1.8** Set up smooth scroll navigation between sections
- [x] **1.9** Implement section ID anchors for navigation links

---

## Phase 2: Hero & Problem Sections ✅
*Build the above-the-fold experience and pain point messaging*

### Hero Section
- [x] **2.1** Create `HeroSection.tsx` component (integrated in LandingPage)
  - [x] 90vh minimum height
  - [x] Brand gradient background
  - [x] Two-column split (55/45) - Copy left, Visual right
  - [x] Responsive: Stack to single column at 768px
- [x] **2.2** Hero copy elements
  - [x] Pre-headline badge: "The Most Reliable Member of Your Firm" (pill-shaped, teal)
  - [x] H1: "Eliminate Distractions. Never Miss a Client Call Again."
  - [x] Subheadline paragraph
- [x] **2.3** Trust indicators
  - [x] Logo bar of 5 South Florida law firm logos (placeholder SVGs)
- [x] **2.4** Dual CTA strategy
  - [x] Primary: "Schedule a Free Demo" (high-contrast button)
  - [x] Secondary: "Watch a 2-Min Demo" (outline/ghost button)
  - [x] Micro-copy: "15-minute setup • No credit card required • 30-day money-back guarantee"
- [x] **2.5** Hero visual
  - [x] Animated product screenshot placeholder
  - [x] "Live Call Transcript" component mockup

### Problem/Pain Point Section
- [x] **3.1** Create `ProblemSection.tsx` component (integrated in LandingPage)
  - [x] Background: `light-gray`
  - [x] Padding: 120px top/bottom desktop, 80px mobile
- [x] **3.2** Section headline
  - [x] "Are You a Lawyer or a Full-Time Receptionist?"
- [x] **3.3** 3-column problem grid (CSS Grid, 1 column mobile)
  - [x] Column 1: "Missed Client Calls" with statistic ($1,200 lost revenue)
  - [x] Column 2: "Crushing Admin Costs" with statistic (90% reduction)
  - [x] Column 3: "Lost Focus on Billable Work" with statistic (6 hours/week)
- [x] **3.4** Add Heroicons for each column
  - [x] Phone-missed-call, currency-dollar, clock icons

---

## Phase 3: Solution & Features
*Position the solution and showcase core capabilities*

### Solution Positioning Section
- [ ] **4.1** Create `SolutionSection.tsx` component
  - [ ] Centered content, max-width 1100px
- [ ] **4.2** Section content
  - [ ] Headline: "The Professionalism of a Partner, The Efficiency of AI."
  - [ ] Solution narrative paragraphs
- [ ] **4.3** Before/After visual
  - [ ] "Before": Chaotic scene illustration
  - [ ] "After": Clean dashboard illustration
  - [ ] 70% width desktop, full width mobile
- [ ] **4.4** UVP callout box
  - [ ] Highlighted box with `bright-teal` border
  - [ ] Integration differentiation message
- [ ] **4.5** Scroll animations
  - [ ] Blur In / Fade In effects on scroll

### Features & Benefits Section
- [ ] **5.1** Create `FeaturesSection.tsx` component
  - [ ] Full-width container, max-width 1200px content
  - [ ] 120px spacing between feature blocks
- [ ] **5.2** Feature 1: 24/7 Intelligent Call Answering
  - [ ] Image right, text left layout
  - [ ] "Live Call Transcript" screenshot
  - [ ] Metric: "Capture 100% of Your Inbound Leads"
- [ ] **5.3** Feature 2: Automated Appointment Scheduling
  - [ ] Text right, image left layout
  - [ ] Calendar integration diagram
  - [ ] Metric: "Save 5+ Hours a Week on Scheduling"
- [ ] **5.4** Feature 3: Custom Client Intake
  - [ ] Image right, text left layout
  - [ ] Intake form screenshot
  - [ ] Metric: "Start Every Consultation Fully Prepared"
- [ ] **5.5** Feature 4: Live Dashboard & Control
  - [ ] Text right, image left layout
  - [ ] Dashboard view with status indicator
  - [ ] Metric: "Full Visibility, Total Control"
- [ ] **5.6** Responsive behavior
  - [ ] Stack to single column at 768px
  - [ ] Consistent 600x450px image aspect ratio

---

## Phase 4: Interactive Components
*Build the ROI calculator and video demo section*

### ROI Calculator Section
- [ ] **6.1** Create `ROICalculator.tsx` component
  - [ ] Centered, max-width 900px
  - [ ] Card with shadow and `teal` border
- [ ] **6.2** Input fields with state management
  - [ ] Monthly Receptionist Cost slider ($0 - $5,000, default $3,750)
  - [ ] Missed Calls Per Week slider (0 - 20, default 5)
  - [ ] Average New Client Value text input (default $5,000)
- [ ] **6.3** Calculation logic
  - [ ] Annual receptionist cost
  - [ ] Annual lost revenue
  - [ ] Total annual cost of problem
  - [ ] Amicus annual cost ($300 × 12)
  - [ ] Annual savings
- [ ] **6.4** Output display
  - [ ] Large animated savings number (Number Ticker effect)
  - [ ] Breakdown: Receptionist savings + Captured revenue
  - [ ] Bar chart comparison visual
- [ ] **6.5** Calculator CTA
  - [ ] "Schedule a Demo & Lock In Your Savings"
- [ ] **6.6** Input validation
  - [ ] Currency field validation
  - [ ] Real-time calculation updates

### Demo/Video Section
- [ ] **7.1** Create `DemoVideoSection.tsx` component
  - [ ] 16:9 aspect ratio container, max-width 900px
- [ ] **7.2** Section content
  - [ ] Headline: "See Amicus AI in Action (2 Minutes)"
  - [ ] Video player placeholder (lazy loaded)
  - [ ] Secondary CTA for personalized demo
- [ ] **7.3** Video requirements
  - [ ] Closed captions support
  - [ ] Play/pause controls
  - [ ] Fullscreen option

---

## Phase 5: Social Proof & Pricing
*Build credibility and present pricing options*

### Social Proof / Case Study Section
- [ ] **8.1** Create `SocialProofSection.tsx` component
  - [ ] `light-gray` background for case study
- [ ] **8.2** Featured case study
  - [ ] Rodriguez & Associates logo and details
  - [ ] Key results: "90% Reduction | 15+ Hours Saved | 100% Leads Captured"
  - [ ] Customer quote with attribution
  - [ ] "Read the Full Case Study" CTA
- [ ] **8.3** Supporting testimonials
  - [ ] 3-column grid of testimonial cards (equal height)
  - [ ] Quote, name, firm, 5-star rating per card
- [ ] **8.4** Stats bar
  - [ ] "100+ South Florida Law Firms"
  - [ ] "50,000+ Client Calls Handled"
  - [ ] "98% Customer Satisfaction"

### Pricing Section
- [ ] **9.1** Create `PricingSection.tsx` component
  - [ ] 3-tier pricing table
  - [ ] Monthly/annual toggle with price animation
- [ ] **9.2** Tier 1: Solo Practitioner
  - [ ] $199/month ($1,999/year - "2 Months Free!")
  - [ ] Features list
  - [ ] "Start Your Free Trial" CTA
- [ ] **9.3** Tier 2: Small Firm (Highlighted)
  - [ ] "Most Popular" badge in `bright-teal`
  - [ ] $349/month ($3,499/year)
  - [ ] Elevated card with thicker border
  - [ ] Primary button style CTA
- [ ] **9.4** Tier 3: Growth
  - [ ] $499/month ($4,999/year)
  - [ ] Features list with CRM integration
  - [ ] "Start Your Free Trial" CTA
- [ ] **9.5** Feature comparison table
  - [ ] Expandable detailed comparison
- [ ] **9.6** FAQ accordion
  - [ ] Unlimited users question
  - [ ] Call limit overage question
  - [ ] Cancellation question
- [ ] **9.7** Trust indicators
  - [ ] 30-day money-back guarantee
  - [ ] No credit card required for trial
- [ ] **9.8** Responsive behavior
  - [ ] Stack vertically on mobile

---

## Phase 6: Trust & Final CTA
*Address technical concerns and provide final conversion opportunity*

### Integration & Security Section
- [ ] **10.1** Create `IntegrationSecuritySection.tsx` component
  - [ ] 50/50 split desktop, stacked mobile
- [ ] **10.2** Integrations component
  - [ ] Headline: "Works With the Tools You Already Use"
  - [ ] Logo grid: Clio, PracticePanther, MyCase, Lawmatics, Google Calendar, Outlook
  - [ ] SVG logos, grayscale with color on hover
  - [ ] "View All Integrations" link
- [ ] **10.3** Security & Compliance component
  - [ ] Headline: "Confidentiality is Our Foundation"
  - [ ] Badges: SOC 2 Type II, GDPR, CCPA
  - [ ] Feature list: E2E Encryption, RBAC, Security Audits
  - [ ] "View Security Documentation" link

### Final CTA Section
- [x] **11.1** Create `FinalCTASection.tsx` component (integrated in LandingPage)
  - [x] Brand gradient background
  - [x] 150px padding top/bottom
  - [x] Full-width with centered content
- [x] **11.2** Section content
  - [x] Headline: "Stop Juggling. Start Practicing Law Again."
  - [x] Supporting text about 100+ firms and free trial
- [x] **11.3** Dual CTAs
  - [x] Primary: "Start My Free Trial" (large, 60px height min)
  - [x] Secondary: "Schedule a 15-Min Demo"
- [x] **11.4** Trust elements
  - [x] "30-day trial"
  - [x] "No credit card required"
  - [ ] "Cancel anytime"

---

## Phase 7: Polish & Optimization
*Performance, SEO, accessibility, and final testing*

### Performance Optimization
- [ ] **12.1** Image optimization
  - [ ] Convert all images to WebP with fallbacks
  - [ ] Implement lazy loading for below-the-fold images
  - [ ] Add responsive `srcset` for key visuals
- [ ] **12.2** Code optimization
  - [ ] Code splitting for large components
  - [ ] Tree shaking for unused code
  - [ ] Minimize bundle size
- [ ] **12.3** Performance targets
  - [ ] First Contentful Paint < 1.8s
  - [ ] Time to Interactive < 3.8s
  - [ ] Lighthouse Performance > 90

### SEO Implementation
- [ ] **13.1** Meta tags
  - [ ] Title tag (< 60 chars)
  - [ ] Meta description (< 160 chars)
  - [ ] Open Graph tags for social sharing
- [ ] **13.2** Structured data (JSON-LD)
  - [ ] LocalBusiness schema
  - [ ] Product schema
  - [ ] FAQPage schema
- [ ] **13.3** Technical SEO
  - [ ] Generate XML sitemap
  - [ ] Add robots.txt
  - [ ] Canonical URLs

### Accessibility Audit (WCAG 2.1 AA)
- [ ] **14.1** Semantic HTML
  - [ ] Proper use of header, main, section, footer
  - [ ] Heading hierarchy (h1-h6)
- [ ] **14.2** Interactive elements
  - [ ] Alt text for all non-decorative images
  - [ ] Full keyboard navigation
  - [ ] Visible focus indicators
- [ ] **14.3** Color contrast
  - [ ] Verify WCAG AA contrast ratios
  - [ ] Test with color blindness simulators
- [ ] **14.4** Screen reader testing
  - [ ] ARIA labels where needed
  - [ ] Announce dynamic content changes

### Final Testing & QA
- [ ] **15.1** Cross-browser testing
  - [ ] Chrome, Firefox, Safari, Edge
  - [ ] Mobile browsers (iOS Safari, Chrome Android)
- [ ] **15.2** Responsive testing
  - [ ] Mobile (320px - 480px)
  - [ ] Tablet (768px - 1024px)
  - [ ] Desktop (1024px+)
  - [ ] Large screens (1440px+)
- [ ] **15.3** Functional testing
  - [ ] All CTAs and links working
  - [ ] ROI calculator calculations accurate
  - [ ] Video playback functional
  - [ ] Form validation working
- [ ] **15.4** Lighthouse audit
  - [ ] Performance > 90
  - [ ] Accessibility > 90
  - [ ] Best Practices > 90
  - [ ] SEO > 90

---

## Component Library Reference

### New Components to Create
```
src/components/landing/
├── Navbar.tsx
├── HeroSection.tsx
├── ProblemSection.tsx
├── SolutionSection.tsx
├── FeaturesSection.tsx
├── ROICalculator.tsx
├── SocialProofSection.tsx
├── PricingSection.tsx
├── IntegrationSecuritySection.tsx
├── DemoVideoSection.tsx
├── FinalCTASection.tsx
├── Footer.tsx
└── index.ts (barrel export)

src/pages/
└── LandingPage.tsx
```

### Reusable UI Components (Already Built)
- Button, IconButton, ButtonGroup
- Card, CardHeader, CardTitle, CardBody, CardFooter, StatCard
- Input, Textarea, Checkbox, Radio, RadioGroup, Toggle
- Select, NativeSelect
- Badge, StatusBadge, CountBadge, PillBadge, BadgeGroup
- ThemeToggle, ThemeSwitch, ThemeSelector

---

## Success Metrics Targets

| Metric | Target |
|--------|--------|
| Demo Request Rate | 4-6% of visitors |
| Free Trial Signups | 3-5% of visitors |
| Bounce Rate | < 35% |
| ROI Calculator Usage | 15%+ of visitors |
| Video Play Rate | 25%+ of visitors |
| Scroll Depth (to Pricing) | 70%+ of visitors |

---

## Notes

- **Mobile-First:** Build all components mobile-first, then scale up
- **Brand Consistency:** Use only colors, fonts, and spacing from the design system
- **Animation:** Use Framer Motion for scroll and interaction animations
- **Performance:** Prioritize Core Web Vitals throughout development
- **Testing:** Test each phase before moving to the next
