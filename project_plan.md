# RMS Landscaping & Construction Website Rebuild

## 1. Project Description
Rebuild the RMS Landscaping & Construction company website as a modern React + TailwindCSS single-page landing site. The site showcases premium hardscaping, landscaping, and outdoor construction services in Lynn, MA. Target users are residential and commercial property owners in the North Shore area seeking professional outdoor construction services.

## 2. Page Structure
- `/` - Home (single-page landing with all sections)

## 3. Core Features
- [x] Fixed navbar with transparent-to-solid scroll behavior
- [x] Full-screen hero section with background image
- [x] Services section with 6 service cards
- [x] Gallery grid with hover overlays
- [x] 4-step process section
- [x] Stats banner with key metrics
- [x] About section with image collage
- [x] CTA banner with background image
- [x] Contact section with form
- [x] Footer with services, areas, contact info
- [x] Floating mobile CTA button
- [x] Scroll animations and hover effects
- [x] Mobile responsive design with hamburger menu

## 4. Data Model Design
No database needed. This is a static marketing/landing page. Contact form will use Readdy built-in form feature.

## 5. Backend / Third-party Integration Plan
- None required for Phase 1. Contact form uses Readdy form feature.

## 6. Development Phase Plan

### Phase 1: Complete Website Build
- Goal: Build entire single-page website with all sections
- Deliverable: Fully functional, responsive RMS Landscaping website with all 11 sections
- Status: In Progress

## 7. Design System (v2 Redesign)

### Colors
- Primary Background (deep navy): `#0f1d3a`
- Secondary Background (medium navy): `#1a2f52`
- Accent/Highlight: `#e07b1a` (amber/orange)
- Light Background: `#f5f0e8` (warm parchment/cream)
- White: `#ffffff`
- Body text on light bg: `#1a1a1a`
- Muted text: `#6b7280`

### Typography
- Headings: Oswald (Google Font), weights 600-700, uppercase, tight letter-spacing
- Body: Source Sans 3 (Google Font), weight 400, line-height ~1.7

### Buttons
- Primary CTA: solid amber `#e07b1a`, deep navy `#0f1d3a` text, Oswald bold, no border-radius
- Secondary: transparent bg, white border, white text
- Hover: primary darkens, secondary fills white/10%

### Amber Accent Bar
- 3px tall × 40px wide amber `#e07b1a` horizontal bar before section headings
- Left-aligned on left sections, centered on centered sections

### Hero
- Full viewport, diagonal bottom clip
- Background image with dark navy gradient overlay

### Layout
- All sections use StyleSystem scales (background, primary, accent, secondary, foreground)
- Sharp corners (no border-radius) throughout