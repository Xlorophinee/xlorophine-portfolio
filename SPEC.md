# Design Portfolio Website - Specification

## 1. Project Overview

- **Project name**: Design Portfolio
- **Type**: Single-page portfolio website
- **Core functionality**: Showcase designer's work with immersive scroll animations, parallax effects, and interactive elements
- **Target users**: Potential clients, employers, collaborators

## 2. UI/UX Specification

### Layout Structure

**Sections (in order):**
1. **Hero Section** - Full viewport, animated intro with name and title
2. **About Section** - Designer bio with floating elements
3. **Services Section** - Skills/services grid with hover cards
4. **Projects Section** - Portfolio showcase with large images
5. **Testimonials Section** - Client reviews carousel
6. **Contact Section** - Contact form with animated background

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary Dark: `#0d0d0d` (near black)
- Secondary Dark: `#1a1a1a` (dark gray)
- Accent Orange: `#ff6b35` (vibrant orange)
- Accent Orange Light: `#ff8c5a`
- Accent Orange Dark: `#e55a2b`
- Text Primary: `#ffffff`
- Text Secondary: `#b3b3b3`
- Gradient: linear-gradient(135deg, #ff6b35 0%, #ff8c5a 50%, #e55a2b 100%)

**Typography:**
- Headings: 'Clash Display', sans-serif (from CDN)
- Body: 'Satoshi', sans-serif (from CDN)
- Hero Title: 80px (desktop), 48px (mobile)
- Section Titles: 48px (desktop), 32px (mobile)
- Body Text: 18px
- Small Text: 14px

**Spacing System:**
- Section padding: 120px vertical (desktop), 80px (mobile)
- Container max-width: 1400px
- Grid gap: 40px
- Card padding: 40px

**Visual Effects:**
- Noise texture overlay (subtle)
- Glow effects on orange elements
- Smooth shadows: `0 20px 60px rgba(255, 107, 53, 0.15)`
- Glass morphism on cards: `backdrop-filter: blur(10px)`

### Components

**Navigation:**
- Fixed top, transparent background with blur on scroll
- Logo (left), menu items (center), CTA button (right)
- Mobile: hamburger menu with full-screen overlay

**Hero Section:**
- Animated text reveal (letter by letter)
- Floating geometric shapes (circles, lines)
- Scroll indicator at bottom
- Cursor trail effect

**About Section:**
- Split layout: image left, text right
- Floating stats counters
- Parallax background elements

**Services Cards:**
- 3-column grid (desktop), 1-column (mobile)
- Icon, title, description
- Hover: scale up, glow effect, border animation
- Staggered reveal on scroll

**Projects Showcase:**
- Large featured projects (2 on desktop)
- Image with overlay on hover
- Project title and category
- Horizontal scroll on mobile

**Testimonials:**
- Auto-rotating carousel
- Quote, client name, company
- Navigation dots

**Contact Section:**
- Animated gradient background
- Contact form (name, email, message)
- Social links
- Map or decorative element

### Animations (Key Focus)

**Scroll Animations (GSAP ScrollTrigger):**
- Section titles: slide up + fade in
- Cards: staggered fade up
- Images: parallax effect (slower scroll)
- Text paragraphs: reveal line by line

**Hover Effects:**
- Buttons: scale + glow pulse
- Cards: lift + shadow increase + border glow
- Links: underline slide animation
- Images: zoom in overlay

**Entrance Animations:**
- Hero: letter-by-letter text reveal
- Navigation: slide down from top
- Sections: fade + slide up (staggered)

**Special Effects:**
- Custom cursor (circle that follows mouse)
- Cursor hover state (expands on interactive elements)
- Smooth scroll (lenis or native CSS scroll-behavior)
- Page transition: fade out/in

**Micro-interactions:**
- Button click: ripple effect
- Form inputs: focus glow
- Scroll progress indicator

## 3. Functionality Specification

### Core Features

1. **Smooth Scroll**: CSS scroll-behavior + GSAP for smooth section transitions
2. **Scroll-triggered Animations**: Elements animate as they enter viewport
3. **Parallax Effects**: Background elements move at different speeds
4. **Custom Cursor**: Interactive cursor that changes state on hover
5. **Mobile Menu**: Full-screen overlay with animated links
6. **Form Validation**: Client-side validation with visual feedback
7. **Lazy Loading**: Images load as they enter viewport

### User Interactions

- Scroll: triggers animations, parallax
- Hover: reveals, glows, expands elements
- Click: menu toggle, form submit, smooth scroll to sections
- Drag: carousel navigation (testimonials)

### Edge Cases

- Disable animations for `prefers-reduced-motion`
- Fallback fonts if CDN fails
- Mobile touch-friendly tap targets (min 44px)
- Form submission feedback (success/error states)

## 4. Acceptance Criteria

### Visual Checkpoints

- [ ] Dark theme with orange accents throughout
- [ ] All sections visible and properly styled
- [ ] Typography matches spec (fonts loaded)
- [ ] Responsive on all breakpoints
- [ ] Glass morphism effects visible
- [ ] Glow effects on orange elements

### Animation Checkpoints

- [ ] Hero text animates on page load
- [ ] Scroll animations trigger on section enter
- [ ] Hover effects work on all interactive elements
- [ ] Parallax works on background elements
- [ ] Custom cursor follows mouse smoothly
- [ ] Mobile menu animates correctly

### Functionality Checkpoints

- [ ] All navigation links work
- [ ] Mobile menu opens/closes
- [ ] Form validates inputs
- [ ] No console errors
- [ ] Smooth scroll works

## 5. Technical Implementation

- **HTML**: Semantic HTML5
- **CSS**: Modern CSS with custom properties, no framework
- **JS**: Vanilla JS with GSAP (CDN) for animations
- **Fonts**: Google Fonts alternative (Fontshare CDN)
- **Icons**: Inline SVG or simple icon set

## 6. File Structure

```
E:\F4ck\
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── SPEC.md
```