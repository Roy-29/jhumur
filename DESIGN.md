---
name: Aurelia
colors:
  surface: '#fff8f7'
  surface-dim: '#e1d8d8'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf1f1'
  surface-container: '#f5ecec'
  surface-container-high: '#f0e6e6'
  surface-container-highest: '#eae0e0'
  on-surface: '#1f1a1b'
  on-surface-variant: '#504445'
  inverse-surface: '#342f30'
  inverse-on-surface: '#f8eeef'
  outline: '#827375'
  outline-variant: '#d4c2c4'
  surface-tint: '#7e525a'
  primary: '#70464e'
  on-primary: '#ffffff'
  primary-container: '#8b5e66'
  on-primary-container: '#ffe6e8'
  inverse-primary: '#f0b8c1'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#525250'
  on-tertiary: '#ffffff'
  tertiary-container: '#6a6a68'
  on-tertiary-container: '#edebe8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9de'
  primary-fixed-dim: '#f0b8c1'
  on-primary-fixed: '#311119'
  on-primary-fixed-variant: '#633b43'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e4e2df'
  tertiary-fixed-dim: '#c8c6c3'
  on-tertiary-fixed: '#1b1c1a'
  on-tertiary-fixed-variant: '#474745'
  background: '#fff8f7'
  on-background: '#1f1a1b'
  surface-variant: '#eae0e0'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  stack-lg: 80px
  stack-md: 48px
  stack-sm: 24px
---

## Brand & Style

The design system is built for a professional editorial-tech portfolio, blending technical precision with high-end creative leadership. The brand personality is authoritative yet approachable, evoking a sense of calm expertise and intellectual depth.

The aesthetic follows a **Sophisticated Minimalist** approach. It prioritizes generous whitespace (breathing room), intentional typographic hierarchy, and a restrained color palette. It avoids the coldness of pure tech by introducing organic warmth through its ivory base and muted plum accents. The goal is to create a digital environment that feels like a premium print publication—timeless, curated, and highly legible.

## Colors

The palette is anchored in warmth and low-fatigue contrast. 

*   **Primary (Muted Rose/Plum):** Used sparingly for accents, active states, and focus indicators to provide a sophisticated feminine touch without being overtly decorative.
*   **Secondary (Deep Charcoal):** Reserved for primary text and high-contrast UI elements to ensure accessibility and professional weight.
*   **Background (Warm Ivory):** The foundation of the system, providing a softer, more premium feel than pure white.
*   **Surface (Warm Gray):** Used for subtle containment, such as cards, input fields, and secondary navigation backgrounds.

## Typography

This design system uses a dual-font strategy to balance editorial flair with technical clarity.

*   **Headlines (Playfair Display):** High-contrast serif that signals leadership and creativity. Use for major page titles and section headers.
*   **Body & UI (Inter):** A neutral, highly legible sans-serif for long-form reading, navigation, and metadata.
*   **Hierarchy:** Maintain significant scale differences between display text and body copy. Large headings should use tighter letter spacing to maintain a structured, "locked-in" appearance.

## Layout & Spacing

The layout is based on a **12-column fixed grid** for desktop, centering the content at a 1200px maximum width to maintain readability. 

*   **Vertical Rhythm:** Use the "Stack" variables to define space between sections. Large gaps (80px+) are encouraged to emphasize the "Leadership" and "Editorial" theme, preventing the UI from feeling cluttered.
*   **Mobile Adaption:** On mobile, the grid collapses to 4 columns. Margins shrink to 20px, and vertical spacing is reduced by 40% to maintain flow.
*   **Alignment:** Text-heavy sections should follow a 7-column or 8-column center-aligned layout within the 12-column grid to optimize line length for the eye.

## Elevation & Depth

This design system avoids heavy shadows in favor of **Tonal Layering** and **Minimalist Depth**.

*   **Surfaces:** Use the Warm Gray (#F2F0ED) for cards and containers against the Ivory background to create depth without relying on shadows.
*   **Shadows:** When necessary for interactive elements (like a hovered card), use a single "Ambient" shadow: `0 4px 20px rgba(26, 26, 26, 0.04)`. It should be barely perceptible, serving only to lift the element off the page.
*   **Navigation:** The sticky navbar should use a backdrop blur (12px) with a semi-transparent Ivory background (#FAF9F6CC) to maintain context as the user scrolls.

## Shapes

The shape language is refined and "Soft." It avoids the playfulness of heavy rounds while softening the harshness of sharp edges.

*   **Standard Elements:** Buttons, cards, and input fields use a `0.25rem` (4px) radius.
*   **Pills/Tags:** Interactive tags and category labels use the `rounded-xl` (12px) or full pill shape to differentiate them from functional UI components.
*   **Images:** Portraits and project thumbnails should use the `rounded-lg` (8px) setting to feel like "objects" on the page.

## Components

*   **Buttons:** Primary buttons use a Deep Charcoal background with White text. Secondary buttons are outlined with a 1px border in Muted Rose. High-state interactions should be subtle (e.g., background shifts to Muted Rose).
*   **Pills & Tags:** Used for "Technology" or "Skills." These should have the Warm Gray background with Charcoal `label-sm` text. No border.
*   **Cards:** Minimal containers with a 1px border of `#E5E2DE` (a slightly darker warm gray). On hover, remove the border and apply the ambient shadow.
*   **Timeline:** For leadership history. Use a vertical 1px line in Muted Rose. The "nodes" on the timeline should be small, solid plum circles.
*   **Sticky Navigation:** A slim, 64px height bar. Logo/Name on the left (Playfair Display) and navigation links on the right (Inter, `label-md`). 
*   **Input Fields:** Underlined style or subtle Warm Gray background boxes. Focus state is indicated by a 1px Muted Rose bottom border or ring.
