# Amicus AI Brand Identity & Design System

## Brand Identity (Contribution led by the Brand Strategist)

### Brand Essence

Amicus AI is defined by a set of core attributes that directly address the needs and values of our target audience—the small law firm owner. Every aspect of our brand and product should reflect the following qualities:

- **Professionalism:** Upholding the highest standards of communication and presentation, mirroring the decorum of the legal profession.
- **Reliability:** Ensuring every call is answered, every message is taken, and the system is always available, 24/7. We are the most dependable member of the firm.
- **Efficiency:** Transforming chaotic workflows into streamlined, automated processes that save time and eliminate administrative burdens.
- **Security:** Protecting sensitive client information with enterprise-grade security and confidentiality.
- **Cost-Effectiveness:** Delivering a clear and significant return on investment by reducing overhead and capturing previously lost revenue.
- **Modernity:** Providing a technologically advanced solution that gives small firms a competitive edge, without the complexity.
- **Control:** Empowering law firm owners to regain control over their time, their client interactions, and their business's growth.

### Brand Voice

- **Tone:** The tone is **professional, confident, and reassuring.** It acknowledges the high-stress environment of our users and speaks to them with the calm authority of a trusted colleague. It is never casual or flippant, but it is also not cold or robotic. The voice should feel like a competent, experienced paralegal: respectful, intelligent, and unflappable.

- **Language:** The language is **clear, direct, and benefit-oriented.** We avoid marketing fluff and technical jargon, instead focusing on the tangible outcomes our service provides. When we discuss legal practice, we use appropriate terminology to demonstrate our understanding of their world (e.g., "billable hours," "client intake," "consultations"), but when we describe our product, we speak in simple, accessible terms.

- **Communication Style:** Our style is **solution-oriented and empathetic.** We lead by acknowledging the specific pain points of the small law firm owner—the missed calls, the administrative overload, the financial anxiety. We then pivot directly to a clear, logical presentation of our service as the definitive solution to those problems, always framing features as direct benefits that restore peace of mind and enable growth.

### Brand Narrative

For the solo and small law firm owner, the dream of independence is often buried under the weight of administrative overload. Every missed call is a lost opportunity, and every moment spent on non-billable tasks is a step away from growth. Amicus AI was created for these attorneys. We provide a sophisticated, AI-powered voice agent that ensures no client ever reaches a voicemail, every appointment is seamlessly scheduled, and the firm projects an image of unwavering professionalism, 24/7. By automating the front desk, we lift the burden of administrative chaos, slash overhead costs, and transform a source of constant stress into a powerful tool for efficiency. Amicus AI gives attorneys back their most valuable asset: their time. Time to practice law, to grow their business, and to be present in their own lives.

## Design System (Contribution led by the Lead UI/UX Designer and Lead Front-End Developer)

### Color Palette

#### Primary Colors

- **Gradient Base:** The core of the Amicus AI visual identity is a linear gradient. It represents the transformation from the traditional, stressful environment of law practice (deep navy) to a modern, efficient, and calm state (energetic teal). This gradient should be used strategically in hero sections, key marketing assets, and subtle brand accents.
  ```css
  linear-gradient(to right, #0a192f, #004d40, #00796b, #00a99d)
  ```

- **Primary Colors (Extracted from gradient):**

| Name        | Hex       | Attribute       |
|-------------|-----------|-----------------|
| Deep Navy   | `#0a192f` | Stability       |
| Deep Pine   | `#053338` | Growth          |
| Dark Teal   | `#004d40` | Professionalism |
| Teal        | `#00796b` | Trust           |
| Sea Green   | `#009384` | Clarity         |
| Bright Teal | `#00a99d` | Modernity       |

#### Secondary Colors

These neutrals provide a clean, accessible foundation for the user interface, ensuring that content is the primary focus.

| Name         | Hex       | Usage                               |
|--------------|-----------|-------------------------------------|
| Primary Text | `#0a192f` | For all primary body copy and headlines |
| Medium Gray  | `#6c757d` | For secondary text, labels, and hints   |
| Light Gray   | `#f8f9fa` | For backgrounds and card elements       |
| White        | `#FFFFFF` | For text on dark backgrounds and fills  |
| Black        | `#000000` | For high-contrast text where needed     |

#### Functional Colors

These colors are used to provide clear, immediate feedback to the user for common interface actions.

| Name    | Hex       | Usage                                     |
|---------|-----------|-------------------------------------------|
| Success | `#28a745` | For successful operations, confirmations  |
| Warning | `#ffc107` | For non-critical alerts and warnings      |
| Error   | `#dc3545` | For errors, failed actions, and deletion  |
| Info    | `#17a2b8` | For informational messages and highlights |

### Typography

#### Font Family

- **Primary Font: Inter**
  - **Justification:** Inter is a highly versatile and readable sans-serif font designed specifically for user interfaces. Its clean, neutral aesthetic projects modernity and clarity, aligning perfectly with our brand essence of efficiency and professionalism. It ensures legibility at all sizes, which is critical for a data-rich application.

- **Secondary Font: DM Serif Display**
  - **Justification:** For major headlines, DM Serif Display provides a necessary touch of sophistication and authority. Its high-contrast letterforms are elegant and commanding, evoking the traditional gravitas of the legal profession. This contrast with Inter creates a balanced visual hierarchy that is both modern and trustworthy.

#### Font Sizes

A modular typographic scale ensures consistency and readability across the entire application.

| Element       | rem    | px  | line-height |
|---------------|--------|-----|-------------|
| H1            | 3.0rem | 48px| 1.2         |
| H2            | 2.5rem | 40px| 1.2         |
| H3            | 2.0rem | 32px| 1.3         |
| H4            | 1.5rem | 24px| 1.4         |
| H5            | 1.25rem| 20px| 1.5         |
| H6            | 1.0rem | 16px| 1.5         |
| Body (Regular)| 1.0rem | 16px| 1.6         |
| Body (Small)  | 0.875rem| 14px| 1.5         |
| Body (XSmall) | 0.75rem| 12px| 1.5         |
| Display       | 4.0rem | 64px| 1.1         |
| Caption       | 0.75rem| 12px| 1.3         |

#### Font Weights

The following font weights will be used to create emphasis and visual hierarchy.

- **Light (300)**
- **Regular (400)**
- **Medium (500)**
- **Semibold (600)**
- **Bold (700)**

### UI Components

#### 21st.dev Components
To build a robust and consistent user interface, we will leverage the comprehensive component library from 21st.dev, focusing on the following categories:
- **Layout:** Grid, Stack, Flex, Container for structuring pages.
- **Forms:** Input, Textarea, Select, Checkbox, Radio Group, and Form Control for all data entry.
- **Feedback:** Alert, Spinner, Progress, Skeleton for communicating system status.
- **Data Display:** Table, Card, Badge, and List for organizing information.
- **Navigation:** Navbar, Breadcrumbs, Tabs, and Pagination.
- **Disclosure:** Accordion, Modal, and Drawer for revealing content contextually.

#### MagicUI Components
To add a layer of polish and delight that reinforces our brand's modernity, we will integrate specific animated components from MagicUI:
- **Animated Gradient:** For hero sections, subtly animating the brand's primary gradient to create a sense of energy and life.
- **Dock:** A macOS-style animated dock for primary navigation on the dashboard, providing a familiar and fluid user experience.
- **Number Ticker:** For displaying key metrics on the dashboard (e.g., calls answered, hours saved), making the ROI feel dynamic and real.
- **Blur In:** A smooth, elegant effect for loading key sections or cards, reinforcing the brand's sophisticated feel.
- **Animated Shiny Text:** Used sparingly on major headlines or calls-to-action to draw attention and add a touch of magic.

#### reactbits.dev Components
For specific interactive patterns, we will utilize components from reactbits.dev:
- **Toggle Switch:** For all boolean settings, providing a clear, modern on/off control.
- **Tooltip:** To provide non-essential information on hover without cluttering the UI.
- **Confirmation Dialog:** For critical actions like deleting data, ensuring user intent.
- **File Uploader:** A clean, drag-and-drop interface for any file upload requirements.

#### Custom Components
To address the unique needs of our service, the following custom components will be designed and built:
- **Live Call Transcript:** A real-time, auto-scrolling component that displays the conversation between the AI agent and the caller, with clear speaker differentiation.
- **Agent Status Indicator:** A simple, elegant visual component for the dashboard that shows the AI agent's current status (e.g., Active, In a Call, Idle).
- **ROI Dashboard Widget:** An interactive widget that visualizes the value being provided, showing metrics like 'Calls Answered,' 'Appointments Booked,' and 'Estimated Hours Saved.'
- **Onboarding Flow Stepper:** A multi-step, guided component to walk new users through the setup process in a simple, digestible way.

### Micro-Interactions
Subtle animations will be used to make the interface feel more responsive and intuitive.
- **Button Hover:** A slight lift or subtle gradient shift to indicate interactivity.
- **Form Focus:** A soft glow or border color change on active input fields.
- **Loading States:** Use of the Skeleton component from 21st.dev to prevent layout shift and manage perceived wait times.
- **Success Actions:** A quick, satisfying checkmark animation upon successful form submission.
- **Navigation:** A smooth underline or background transition for active navigation links.
- **Scrolling:** Subtle fade-in effects for content as it enters the viewport.

### Responsive Design (Contribution led by the Lead Front-End Developer)

- **Mobile-First Approach:** Our design and development process will prioritize the mobile experience first, ensuring the core functionality is seamless on small screens. We will then scale up the design for larger viewports.

- **Breakpoints:** We will use the standard Tailwind CSS breakpoints for a consistent responsive layout.
  - **sm:** 640px
  - **md:** 768px
  - **lg:** 1024px
  - **xl:** 1280px
  - **2xl:** 1536px

- **Mobile Adaptations:**
  - **Navigation:** The primary navigation will collapse into a hamburger menu on mobile devices.
  - **Layouts:** Multi-column layouts will stack vertically on smaller screens.
  - **Touch Targets:** Buttons and interactive elements will have a minimum height of 44px to ensure easy tapping.

### Accessibility

We are committed to building a product that is usable by everyone. Our accessibility commitments include:
- **Color Contrast:** All text will meet WCAG AA contrast standards against its background.
- **Keyboard Navigation:** The entire application will be navigable and operable using only a keyboard.
- **Screen Reader Support:** We will use semantic HTML and ARIA (Accessible Rich Internet Applications) attributes to ensure full compatibility with screen readers.
- **Visible Focus Indicators:** A clear, visible focus state will be present on all interactive elements.
- **Respect for Reduced Motion:** All non-essential animations will be disabled for users who have enabled reduced motion preferences in their system settings.

### Dark/Light Mode

Both dark and light themes will be fully supported. We will use **DaisyUI themes** to manage the color schemes efficiently. The application will automatically detect the user's system preference on their first visit and provide a user-selectable toggle to switch between modes at any time.

## Implementation Guidelines (Contribution led by the Lead Front-End Developer)

### CSS Framework
- **Tailwind CSS:** The primary framework for building the user interface, enabling rapid development with a utility-first approach.
- **DaisyUI:** A plugin for Tailwind CSS that will be used to manage themes (especially for dark/light mode) and provide a base for some components.
- **Custom Utilities:** A dedicated file for any custom, reusable CSS classes that are not covered by the primary framework.

### Animation Library
- **Framer Motion:** The primary library for complex, state-based animations and gestures, such as page transitions or interactive component animations.
- **Tailwind Animations:** Standard Tailwind CSS animation utilities will be used for simpler, class-based animations like spinners, pulses, and hover effects.

### Icon System
- **Heroicons:** The default icon set for the application, providing a comprehensive and consistent suite of professional-grade SVG icons.
- **Custom SVGs:** For any unique icons or brand marks, custom-designed SVGs will be used and optimized for performance.

### Asset Management
- **SVG:** The required format for all icons and simple vector illustrations to ensure scalability and sharpness.
- **WebP:** The preferred format for all raster images (photos, complex illustrations) to ensure optimal compression and quality for the web.
- **MP4/WebM:** The required formats for any video content, providing a balance of compatibility and performance.

### Code Structure
- **Component-Based Architecture:** The front-end will be built using a strict component-based architecture (e.g., in React), with clear separation of concerns.
- **Utility-First CSS:** We will adhere to the utility-first principles of Tailwind CSS to avoid writing custom CSS wherever possible.
- **Responsive Variants:** All styling will be written with responsive design in mind, using Tailwind’s breakpoint variants to adapt the layout for different screen sizes.

## Design Tokens

```json
{
  "colors": {
    "primary": {
      "deep-navy": "#0a192f",
      "deep-pine": "#053338",
      "dark-teal": "#004d40",
      "teal": "#00796b",
      "sea-green": "#009384",
      "bright-teal": "#00a99d"
    },
    "neutral": {
      "primary-text": "#0a192f",
      "medium-gray": "#6c757d",
      "light-gray": "#f8f9fa",
      "white": "#FFFFFF",
      "black": "#000000"
    },
    "functional": {
      "success": "#28a745",
      "warning": "#ffc107",
      "error": "#dc3545",
      "info": "#17a2b8"
    }
  },
  "typography": {
    "fontFamily": {
      "primary": "Inter, sans-serif",
      "secondary": "\"DM Serif Display\", serif"
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem"
  },
  "borderRadius": {
    "sm": "0.125rem",
    "md": "0.25rem",
    "lg": "0.5rem",
    "xl": "1rem",
    "full": "9999px"
  }
}
```
