# Product Requirements Document: Amicus AI Landing Page

## Executive Overview

**Product:** Amicus AI - AI-Powered Voice Agent for Small Law Firms

**Purpose:** The primary goal of this landing page is to convert small law firm owners in South Florida, who are in the "Problem Aware" stage, into qualified leads. We will achieve this by building immediate trust, demonstrating a clear and compelling Return on Investment (ROI) through significant cost savings, and showcasing how our platform directly solves their most pressing pain points: high administrative overhead, missed client calls, and operational inefficiency.

## Page Architecture & UI Components

### 1. Navigation Bar

- **Requirements:**
  - **Position:** Fixed/sticky header, remains visible on scroll.
  - **Components:**
    - Logo: Amicus AI logo (left-aligned, clickable to home).
    - Primary navigation links: Features, Pricing, Testimonials, Resources.
    - Secondary actions: "Schedule a Demo" (primary CTA), "Sign In" (text link).
  - **Behavior:**
    - Desktop: Horizontal navigation.
    - Mobile: Hamburger menu with slide-out drawer.
    - Transparent on hero section, transitions to a solid `neutral.light-gray` background with a subtle shadow after scroll.
- **Specifications:**
  - Height: 80px desktop, 64px mobile.
  - Max-width: 1440px, centered.
  - Z-index: 1000.

### 2. Hero Section

- **Requirements:**
  - **Layout:** Two-column split (55/45) - Copy left, Visual right.
  - **Copy Structure:**
    - **Pre-headline:** Small text badge with an icon.
      - **Text:** "The Most Reliable Member of Your Firm"
      - **Style:** Pill-shaped badge using the `primary.teal` color.
    - **Headline (H1):** "Eliminate Distractions. Never Miss a Client Call Again."
      - *Justification:* Directly addresses the avatar's primary pain points of constant interruptions and lost opportunities.
    - **Subheadline:** "Amicus AI provides your small law firm with a professional, 24/7 voice agent to answer calls, book appointments, and onboard new clients—all for less than 10% the cost of a human receptionist. Regain your focus and grow your practice."
    - **Trust Indicators:** Logo bar of 5 recognizable (but generic for this PRD) South Florida law firms.
    - **Dual CTA Strategy:**
      - **Primary:** "Schedule a Free Demo" (high-contrast button).
      - **Secondary:** "Watch a 2-Min Demo" (outline/ghost button linking to a demo video modal).
      - **Micro-copy:** "15-minute setup • No credit card required • 30-day money-back guarantee"
  - **Visual Component:**
    - **Type:** Animated product screenshot showing the "Live Call Transcript" custom component in action.
    - **Requirements:** The visual should depict a call from a potential new client being handled, with the transcript clearly visible. Key information (Name, Phone, Case Type) should be highlighted as it's captured by the AI. The overall UI should reflect the `brand_system.md` design.
- **Technical Specifications:**
  - Section height: 90vh minimum.
  - Background: The brand's primary `linear-gradient(to right, #0a192f, #004d40, #00796b, #00a99d)`.
  - Responsive: Stacks to a single column at the `md` (768px) breakpoint.

### 3. Problem/Pain Point Section

- **Requirements:**
  - **Purpose:** To make the Problem Aware avatar (David Rodriguez) feel seen and understood.
  - **Structure:** Question headline + 3-column grid.
  - **Content Components:**
    - **Section Headline:** "Are You a Lawyer or a Full-Time Receptionist?"
    - **Problem Statements (3-column grid):**
      - **Column 1: "Missed Client Calls"** - Every unanswered ring is a potential client hiring your competitor. The financial and reputational cost is staggering.
        - **Statistic:** "The average missed call costs a small firm **$1,200** in lost potential revenue."
      - **Column 2: "Crushing Admin Costs"** - A full-time receptionist in South Florida costs over $45,000/year, a massive drain on a small firm's resources.
        - **Statistic:** "Reduce your front-desk overhead by up to **90%** compared to a traditional hire."
      - **Column 3: "Lost Focus on Billable Work"** - Constant interruptions from non-billable tasks prevent you from focusing on what truly matters: practicing law and winning cases.
        - **Statistic:** "Attorneys lose an average of **6 hours per week** to administrative tasks that can be automated."
    - **Visual Treatment:** Each column will feature a simple, elegant line icon from the Heroicons set (e.g., `phone-missed-call`, `currency-dollar`, `clock`).
- **Technical Specifications:**
  - Background: `neutral.light-gray` to contrast with the hero section.
  - Padding: 120px top/bottom desktop, 80px mobile.
  - Grid: CSS Grid, 3 columns desktop, 1 column mobile.

### 4. Solution Positioning Section

- **Requirements:**
  - **Purpose:** To introduce Amicus AI as the definitive solution to the previously stated problems.
  - **Structure:** Narrative + "Before/After" visual.
  - **Content Components:**
    - **Headline:** "The Professionalism of a Partner, The Efficiency of AI."
    - **Solution Narrative:**
      - "You didn't go to law school to answer phones. The constant administrative burden not only drains your time but also creates a barrier between you and your clients. It forces you to choose between focusing on a critical brief and capturing a new lead.
      - Amicus AI removes that impossible choice. We believe that technology should serve, not complicate. Our AI was designed with the sole purpose of restoring order and professionalism to your firm's front desk, allowing you to be the lawyer you were meant to be.
      - The result is a more profitable, more professional, and less stressful practice."
    - **Visual Proof:** A side-by-side animated visual.
      - **"Before":** A chaotic scene with a ringing phone, overflowing inbox notifications, and scattered papers.
      - **"After":** A clean, organized desk with the Amicus AI dashboard calmly displaying "All Calls Handled."
    - **Unique Value Proposition Callout:** A highlighted box with a border in the `primary.bright-teal` color.
      - **Text:** "Unlike a traditional answering service, Amicus AI integrates directly with your calendar and case management software, providing intelligent, context-aware responses that feel like an in-house paralegal."
- **Technical Specifications:**
  - Layout: Centered content, max-width 1100px.
  - Visual element: 70% width on desktop, full width mobile.
  - Micro-interactions: Elements fade in on scroll using the `Blur In` effect from MagicUI.

### 5. Features & Benefits Section

- **Requirements:**
  - **Purpose:** To detail the core capabilities of Amicus AI, always tying them to a tangible benefit for the law firm owner.
  - **Structure:** Alternating layout with 4 primary features.
  - **Layout Pattern:**
    - Feature 1: Image right, text left.
    - Feature 2: Text right, image left.
    - Feature 3: Image right, text left.
    - Feature 4: Text right, image left.
  - **Feature Blocks:**
    - **Feature 1: 24/7 Intelligent Call Answering**
      - **Visual:** Screenshot of the "Live Call Transcript" component.
      - **Description:** "Our AI agent answers every call instantly, day or night, with a professional, human-like voice. Stop losing clients to voicemail. Whether it's a new lead or an existing client, they are always met with a prompt, courteous, and intelligent response, reinforcing your firm's reputation for excellence."
      - **Metric Callout:** "Capture 100% of Your Inbound Leads"
    - **Feature 2: Automated Appointment Scheduling**
      - **Visual:** A diagram showing the AI checking the lawyer's calendar and offering available slots to a caller.
      - **Description:** "Eliminate the endless back-and-forth of scheduling. Amicus AI integrates with your calendar to book qualified new client consultations directly, based on your availability. You simply get a notification with the new appointment—no effort required."
      - **Metric Callout:** "Save 5+ Hours a Week on Scheduling"
    - **Feature 3: Custom Client Intake**
      - **Visual:** A screenshot of the simple form used to set up the custom intake questions.
      - **Description:** "Ensure you have all the critical information before you even speak to a new client. Customize the intake questions our AI asks, from basic contact details to the specifics of their legal matter. Every consultation begins with you being fully prepared and in control."
      - **Metric Callout:** "Start Every Consultation Fully Prepared"
    - **Feature 4: Live Dashboard & Control**
      - **Visual:** The main dashboard view, featuring the "Agent Status Indicator" and "ROI Dashboard Widget."
      - **Description:** "Maintain complete visibility without being interrupted. Our intuitive dashboard provides a live feed of all call activity, transcripts, and scheduled appointments. You can take over a call with a single click at any time, giving you the perfect balance of automation and control."
      - **Metric Callout:** "Full Visibility, Total Control"
- **Technical Specifications:**
  - Each feature block: Full-width container with max-width 1200px content.
  - Spacing: 120px between feature blocks.
  - Images: 600x450px, consistent aspect ratio, with subtle shadow.
  - Responsive: Stack to single column at `md` (768px) breakpoint.

### 6. ROI Calculator Section

- **Requirements:**
  - **Purpose:** To provide a tangible, personalized demonstration of the immense value and cost savings, directly addressing the avatar's price sensitivity and need for a clear ROI.
  - **Type:** Interactive calculator tool.
  - **Functional Components:**
    - **Input Fields:**
      - **Your Current Monthly Receptionist Cost:** (Slider, $0 - $5,000). Defaults to $3,750 (the average for a $45k/year salary).
      - **Estimated Missed Calls Per Week:** (Slider, 0 - 20). Defaults to 5.
      - **Average Value of a New Client:** ($, text input). Defaults to $5,000.
    - **Calculation Logic:**
      - `annualReceptionistCost = monthlyReceptionistCost * 12`
      - `annualLostRevenue = missedCallsPerWeek * 52 * avgNewClientValue`
      - `totalAnnualCostOfProblem = annualReceptionistCost + annualLostRevenue`
      - `amicusAnnualCost = 300 * 12` (based on a $300/mo plan)
      - `annualSavings = totalAnnualCostOfProblem - amicusAnnualCost`
    - **Output Display:**
      - A large, prominent number showing the **Total Annual Savings**.
      - A breakdown of the savings: "Receptionist Cost Savings" and "Captured Revenue."
      - A simple bar chart comparing "Your Current Costs" vs. "Your Costs with Amicus AI."
    - **CTA:** "Schedule a Demo & Lock In Your Savings"
- **Visual Design:**
  - **Layout:** Centered, max-width 900px.
  - **Style:** A card from the 21st.dev library with a subtle shadow and a border in `primary.teal`.
  - **Color:** Use `primary.bright-teal` for the calculated results to make them pop.
  - **Typography:** Use the `Display` font size (64px) for the main ROI figure, animated with the `Number Ticker` from MagicUI.
- **Technical Specifications:**
  - React component with state management for real-time calculation updates.
  - Input validation for the currency field.
  - Results animate on calculation.

### 7. Social Proof / Case Study Section

- **Requirements:**
  - **Purpose:** To build overwhelming credibility and alleviate the avatar's skepticism and risk aversion.
  - **Structure:** Featured case study + supporting testimonials.
  - **Primary Case Study Component:**
    - **Layout:** Full-width feature with a prominent local (fictional) law firm logo.
    - **Required Elements:**
      - **Customer:** Rodriguez & Associates, Coral Gables, FL
      - **Key Results:** "90% Reduction in Overhead | 15+ Hours Saved Weekly | 100% of Leads Captured"
      - **Customer Quote:** "I was drowning in administrative work and losing clients. Amicus AI saved my practice. I’m finally focusing on being a lawyer again, and my firm has never been more profitable. The peace of mind is priceless." - David Rodriguez, Managing Partner.
      - **CTA:** "Read the Full Case Study"
  - **Supporting Testimonials:**
    - **Layout:** 3-column grid of testimonial cards.
    - **Per Testimonial:** Short quote, customer name, firm name, and a 5-star rating.
  - **Stats Bar:**
    - **Content:** "Trusted by 100+ South Florida Law Firms | 50,000+ Client Calls Handled | 98% Customer Satisfaction"
- **Technical Specifications:**
  - Case study section has a `neutral.light-gray` background.
  - Testimonial cards will have equal height using CSS Grid.
  - Logos will be in SVG format.
  - Responsive: Stacks to a single column on mobile.

### 8. Pricing Section

- **Requirements:**
  - **Purpose:** To present simple, transparent pricing that directly aligns with the research on the avatar's price tolerance ($200-$500/mo).
  - **Structure:** 3-tier pricing table with a monthly/annual toggle.
  - **Pricing Tiers:**
    - **Tier 1: Solo Practitioner**
      - **Price:** $199/month (or $1,999/year - "2 Months Free!")
      - **Features:** 100 Calls/Month, Appointment Scheduling, Client Intake, Call Transcripts.
      - **CTA:** "Start Your Free Trial"
    - **Tier 2: Small Firm (Highlighted)**
      - **Highlight:** "Most Popular" badge in `primary.bright-teal`.
      - **Price:** $349/month (or $3,499/year)
      - **Features:** Everything in Solo, plus 300 Calls/Month, Calendar Integration, Custom Intake Forms.
      - **CTA:** "Start Your Free Trial" (primary button style).
    - **Tier 3: Growth**
      - **Price:** $499/month (or $4,999/year)
      - **Features:** Everything in Small Firm, plus 1000 Calls/Month, CRM Integration, Advanced Analytics.
      - **CTA:** "Start Your Free Trial"
  - **Feature Comparison Table:** A detailed, expandable table below the cards comparing all features.
  - **Additional Elements:**
    - **FAQ:** "Is it really unlimited users?" (Yes), "What happens if I go over my call limit?" (We'll notify you to upgrade), "Can I cancel anytime?" (Yes).
    - **Trust Indicators:** "30-day money-back guarantee," "No credit card required for trial."
- **Technical Specifications:**
  - The "Most Popular" card is slightly elevated with a thicker border.
  - The annual/monthly toggle animates the price change.
  - Stacks vertically on mobile, with each plan becoming a full-width card.

### 9. Integration & Security Section

- **Requirements:**
  - **Purpose:** To address the technical concerns of a skeptical buyer.
  - **Structure:** Two sub-sections side-by-side.
  - **Integrations Component:**
    - **Headline:** "Works With the Tools You Already Use"
    - **Logo Grid:** Logos for Clio, PracticePanther, MyCase, Lawmatics, Google Calendar, Outlook.
    - **CTA:** "View All Integrations"
  - **Security & Compliance Component:**
    - **Headline:** "Confidentiality is Our Foundation"
    - **Badge Display:** SOC 2 Type II, GDPR Compliant, CCPA Compliant.
    - **Feature List:** "End-to-End Encryption," "Role-Based Access Control," "Regular Security Audits."
    - **Link:** "View Security Documentation"
- **Technical Specifications:**
  - 50/50 split on desktop, stacked on mobile.
  - Logos are SVG, grayscale with color on hover.

### 10. Demo/Video Section

- **Requirements:**
  - **Purpose:** A final, visual push for those who prefer watching to reading.
  - **Structure:** Embedded video with a strong headline.
  - **Components:**
    - **Headline:** "See Amicus AI in Action (2 Minutes)"
    - **Video Player:** A 2-minute walkthrough showing the entire lifecycle: a call comes in, the AI answers, books an appointment in the calendar, and the lawyer gets a clean summary.
    - **Secondary CTA:** "Ready to see it work for your firm? Schedule a personalized demo."
- **Technical Specifications:**
  - Video container: 16:9 aspect ratio, max-width 900px, centered.
  - Lazy load the video to optimize page performance.
  - Include closed captions.

### 11. Final CTA Section

- **Requirements:**
  - **Purpose:** A high-impact, final conversion opportunity.
  - **Structure:** Centered CTA.
  - **Components:**
    - **Headline:** "Stop Juggling. Start Practicing Law Again."
    - **Supporting Text:** "Join over 100 other South Florida firms who have transformed their practice. Start your free, no-risk 30-day trial today."
    - **Dual CTAs:**
      - **Primary:** "Start My Free Trial"
      - **Secondary:** "Schedule a 15-Min Demo"
    - **Trust Elements:** "30-day trial," "No credit card required," "Cancel anytime."
- **Visual Design:**
  - **Background:** The brand's primary gradient.
  - **Padding:** 150px top/bottom to create a powerful visual break.
- **Technical Specifications:**
  - Full-width section with centered content.
  - Buttons are large (60px height minimum).

### 12. Footer

- **Requirements:**
  - **Purpose:** Comprehensive navigation and legal information.
  - **Structure:** 5-column layout.
  - **Content Sections:**
    - **Column 1: Company Info:** Logo, tagline, social media icons (LinkedIn, X/Twitter), Copyright.
    - **Column 2: Product:** Features, Pricing, Integrations, Security.
    - **Column 3: Resources:** Blog, Case Studies, Help Center.
    - **Column 4: Company:** About Us, Contact, Careers.
    - **Column 5: Legal:** Privacy Policy, Terms of Service.
- **Technical Specifications:**
  - Background: `primary.deep-navy`.
  - Text: `neutral.white`.
  - Stacks to a single column on mobile.

## Visual Style Guide

*This section directly inherits all specifications from the **Amicus AI Brand Identity & Design System** document.*

### Color Palette

- **Primary Brand Colors:**
  - **Primary Gradient:** `linear-gradient(to right, #0a192f, #004d40, #00796b, #00a99d)`
  - **Accent:** `#00a99d` (Bright Teal) - for primary CTAs and highlights.
- **Neutral Colors:**
  - **Background (light mode):** `#f8f9fa`
  - **Background (dark mode):** `#0a192f`
  - **Text Primary (light mode):** `#0a192f`
  - **Text Primary (dark mode):** `#f8f9fa`
  - **Text Secondary (light mode):** `#6c757d`
  - **Text Secondary (dark mode):** `#adb5bd`
  - **Borders (light mode):** `#dee2e6`
  - **Borders (dark mode):** `#343a40`
- **Semantic Colors:** As defined in the Design System (Success, Warning, Error, Info).

### Typography

- **Font Families:**
  - **Headings:** DM Serif Display
  - **Body:** Inter
- **Type Scale:** As defined in the Design System's typographic scale.

### Spacing System

- **Base Unit:** 4px (e.g., `space-1` is 4px, `space-4` is 16px).
- **Scale:** A 4px-based scale will be used for all padding, margins, and layout spacing, consistent with the Design Tokens.

### Component Styles

- **Buttons, Cards, Input Fields:** All component styling will adhere strictly to the specifications outlined in the **Amicus AI Brand Identity & Design System** and implemented via Tailwind CSS with DaisyUI presets.

## Technical Requirements

### Performance

- **First Contentful Paint:** < 1.8 seconds
- **Time to Interactive:** < 3.8 seconds
- **Lighthouse Score:** > 90 (Performance, Accessibility, Best Practices, SEO).

### Image Optimization

- **Format:** Use WebP format with automatic fallback.
- **Lazy Loading:** Implement for all below-the-fold images.
- **Responsive Images:** Use `srcset` for all key visuals.

### Code Architecture

- **Framework:** React (Vite) with functional components and hooks.
- **Styling:** Tailwind CSS (utility-first) with DaisyUI for theming and base components.
- **State Management:** React Context for global state like theme (light/dark).

### Accessibility (WCAG 2.1 AA)

- **Semantic HTML5:** Use of `header`, `main`, `section`, `footer`, etc.
- **Alt Text:** Required for all non-decorative images.
- **Keyboard Navigation:** Full site must be navigable via keyboard.
- **Focus Indicators:** Must be clearly visible on all interactive elements.

### SEO Requirements

- **Meta Tags:** Title (<60 chars), Description (<160 chars), OG tags.
- **Structured Data:** JSON-LD schema for `LocalBusiness` (law firm service), `Product`, and `FAQPage`.
- **Sitemap:** XML sitemap to be generated and submitted.

## Content Guidelines for Legal Audience

### Voice & Tone

- **Professional & Reassuring:** The tone must be one of calm competence. It should feel like a trusted colleague offering a solution, not a salesperson pushing a product.
- **Empathetic & Direct:** Acknowledge the user's stress and frustration directly, then immediately pivot to the solution.
- **Benefit-Focused:** Always connect features to the core desires of the avatar: cost savings, time savings, and peace of mind.

### Copywriting Principles

- **Lead with ROI:** The primary message is cost savings. Frame everything through the lens of financial benefit.
- **Use Specific Numbers:** "Save $3,500 a month" is better than "save money."
- **Address Skepticism:** Preemptively answer questions about reliability, professionalism, and complexity.
- **Use Power Words for Lawyers:** "Streamline," "Optimize," "Automate," "Ensure," "Protect."

## Success Metrics

### Primary KPIs

- **Demo Request Rate:** Target 4-6% of visitors.
- **Free Trial Signups:** Target 3-5% of visitors.
- **Bounce Rate:** Target < 35%.

### Secondary Metrics

- **ROI Calculator Usage:** Target 15%+ of visitors interacting with it.
- **Video Play Rate:** Target 25%+ of visitors.
- **Scroll Depth:** Target 70%+ reaching the Pricing section.
