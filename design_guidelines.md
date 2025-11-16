# MorphFit Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Product Showcase)

**Primary References:** Apple (product pages), Peloton, Tesla — premium product showcases that balance innovation with clarity

**Key Principles:**
- Premium yet approachable aesthetic that communicates innovation
- Product-first presentation with generous whitespace
- Clear information hierarchy supporting purchase journey
- Transformation theme (wardrobe → fitness) reflected in layout transitions

## Typography

**Font Families:** 
- Primary: Inter (headings, UI) - modern, clean
- Secondary: System UI stack for body text - optimal readability

**Hierarchy:**
- H1: 3xl-5xl (responsive), font-bold - hero statements
- H2: 2xl-4xl, font-semibold - section headers
- H3: xl-2xl, font-semibold - subsections
- Body: base-lg, font-normal - descriptions, forms
- Small: sm, font-medium - labels, captions

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6, p-8
- Section spacing: py-16, py-20, py-24
- Element gaps: gap-4, gap-6, gap-8

**Grid System:**
- Desktop: max-w-7xl container, 12-column grid
- Product features: grid-cols-3 (desktop) → grid-cols-1 (mobile)
- About/Content: max-w-4xl for text-heavy sections

## Component Library

### Homepage
**Hero Section (100vh):**
- Full-screen hero with product image/video showing transformation concept
- Centered headline + subheadline + CTA button with backdrop-blur-md background
- Scroll indicator at bottom

**Product Showcase (3-column grid):**
- Key features with icons (Heroicons), title, description
- Stats section: 4-column grid for metrics (space saved, workouts supported, etc.)

**Transformation Demo:**
- Side-by-side or animated sequence showing wardrobe → fitness mode
- Supporting text explaining the innovation

**CTA Section:**
- Full-width with background treatment
- Pre-order/Learn More buttons

### Product Page
**Product Hero:**
- Large product image gallery (left 60%) + key details sidebar (right 40%)
- Image carousel with thumbnails

**Configurator Section:**
- Card-based layout with backdrop-blur-sm backgrounds
- Checkbox/toggle options for extras (resistance bands, yoga mat storage, mirror upgrade)
- Real-time price display (sticky on scroll)
- Visual indicators for selected options

**Specifications:**
- 2-column grid: dimensions, materials, capacity, weight limits
- Collapsible technical details accordion

### About Us Page
**Story Section:**
- Asymmetric layout: text block (left) + founder image (right)
- Timeline component for brand journey

**Mission/Vision:**
- Centered content, max-w-3xl
- Icon + text cards for core values (3-column grid)

**Team Section (if applicable):**
- Photo grid with names and roles

### Forms (Contact & Purchase)
**Contact Form:**
- Single column, max-w-2xl centered
- Fields: Name, Email, Phone, Message (textarea)
- Submit button with loading state

**Purchase Form:**
- Multi-step layout or single comprehensive form
- Sections: Customer Info, Product Configuration Summary, Delivery Details, Payment (placeholder)
- Order summary sidebar (sticky on desktop)
- Clear progress indicators if multi-step

### Navigation
**Header:**
- Transparent on hero, solid on scroll with backdrop-blur
- Logo (left) + nav links (center/right) + CTA button
- Mobile: hamburger menu with full-screen overlay

**Footer:**
- 4-column grid: About, Product Links, Support, Newsletter signup
- Social icons, copyright

## Animations

Use sparingly, only for:
- Smooth scroll behavior
- Product image carousel transitions
- Form field validation feedback
- CTA button micro-interactions (scale/opacity on hover)

## Images

**Required Images:**
1. **Homepage Hero:** Full-width hero showing MorphFit in wardrobe mode with fitness equipment visible/transforming (lifestyle shot in modern home)
2. **Transformation Sequence:** 3-4 images showing wardrobe opening/transforming into fitness setup
3. **Product Page Hero:** High-quality product shots from multiple angles (closed, open, in-use)
4. **About Page:** Founder/team photo, product development/workshop images
5. **Feature Icons:** Use Heroicons for UI elements throughout

**Image Treatment:**
- Product images: Clean backgrounds, consistent lighting
- Lifestyle images: Authentic home settings, diverse users
- All images: High resolution, optimized for web

## Accessibility

- ARIA labels on all interactive elements
- Form validation with clear error messages
- Keyboard navigation support throughout
- Focus states visible on all interactive components
- Semantic HTML structure (header, main, nav, footer, article)