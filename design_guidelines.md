# Design Guidelines: Ooty Bakery Website

## Design Approach
**Selected Approach:** Reference-Based (Food & Hospitality)
Drawing inspiration from successful bakery and food service websites that prioritize visual appeal and immediate action. The design emphasizes warm, inviting aesthetics with a singular focus on driving WhatsApp engagement.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Warm Brown: 30 45% 30% (from logo, main branding)
- Cream: 40 60% 90% (soft, bakery warmth)
- Rich Chocolate: 25 40% 25% (depth, text)

**Accent Colors:**
- Vibrant Orange: 25 85% 55% (WhatsApp CTA, energy)
- Golden Toast: 35 70% 65% (highlights, warmth)

**Background Treatment:**
- Semi-transparent overlay (rgba 30 40% 20% / 0.7) over product images for text readability
- Soft gradient overlays to create depth without obscuring delicious product photography

### B. Typography
**Font Families:**
- Headings: 'Playfair Display' (serif, elegant bakery feel)
- Body: 'Inter' (clean, highly readable)

**Hierarchy:**
- Title: 4xl to 6xl (bold, 700 weight)
- Tagline: xl to 2xl (medium, 500 weight)
- CTA Button: lg to xl (semibold, 600 weight)
- Body: base to lg (regular, 400 weight)

### C. Layout System
**Spacing Primitives:** Consistently use Tailwind units of 4, 6, 8, 12, 16, 20
- Tight spacing: p-4, m-4
- Standard spacing: p-8, gap-8
- Generous spacing: py-16, py-20

**Container:**
- Max width: max-w-6xl
- Padding: px-4 to px-8

### D. Component Library

**Hero Section (Full Height):**
- Full-viewport immersive hero (min-h-screen) with product background images
- Logo centered prominently at top (h-24 to h-32)
- "Ooty Bakery" title - large, elegant typography
- Tagline: "Authentic Ooty Varkey & Fresh Baked Goods"
- Massive WhatsApp CTA button with phone icon and "WhatsApp Me" text
- Background: Biscuits and varkey images with subtle parallax effect

**WhatsApp CTA Button:**
- Large size: px-12 py-6
- Vibrant orange background with white text
- WhatsApp icon (from Font Awesome or Heroicons)
- Rounded corners: rounded-full
- Shadow: shadow-2xl for prominence
- Hover state: Slight scale and brightness increase
- Blur background if placed over images

**Logo Display:**
- Prominent placement in hero center-top
- Drop shadow for visibility over background images
- Responsive sizing: h-20 (mobile) to h-32 (desktop)

**Product Background Treatment:**
- Multiple product images (biscuits, varkey) positioned strategically
- Subtle zoom animation on scroll (optional, minimal)
- Overlay gradients to ensure text contrast
- Images should feel warm, appetizing, and close-up

**Trust Elements:**
- Small text: "Family Recipe Since [year]" or "Authentic Ooty Tradition"
- Positioned subtly near bottom of hero

### E. Animations
**Minimal, Purpose-Driven:**
- Gentle fade-in on page load
- Subtle button pulse on WhatsApp CTA (draws attention)
- Smooth hover transitions (0.3s ease)
- NO scroll-triggered animations to keep focus on CTA

## Images

**Hero Background (Essential):**
- Primary: Full-width background featuring the varkey and biscuits images provided
- Treatment: Slightly darkened overlay to ensure text legibility
- Positioning: Cover the entire viewport, object-position center
- Effect: Warm, appetizing, close-up shots that make products look irresistible

**Logo Placement:**
- The provided New B.S Bakery logo
- Positioned prominently in hero section center-top
- White or light drop shadow for contrast against product backgrounds

**Image Strategy:**
The website uses a large, immersive hero image approach with the provided product photos as the primary visual anchor. The background should feel rich and appetizing, creating immediate desire for the bakery's products.

## Layout Structure

**Single-Page Focus:**
1. **Hero Section (100vh):**
   - Logo at top-center
   - "Ooty Bakery" title
   - Brief tagline about authentic Ooty varkey
   - Prominent WhatsApp CTA button (centered, impossible to miss)
   - Product images as background

2. **Optional Mini-Info Section (if space allows):**
   - Quick 2-3 product highlights with icons
   - Operating hours or location (if desired)
   - Secondary WhatsApp mention

**Mobile-First Priority:**
- Stack elements vertically on mobile
- Ensure WhatsApp button is thumb-friendly (min 48px height)
- Logo scales appropriately
- Text remains legible over background images

## Accessibility & Quality
- Dark mode: Not needed for this use case
- High contrast ratios for text over images (WCAG AA minimum)
- Touch targets: Minimum 48x48px for mobile
- Font Awesome or Heroicons for WhatsApp icon
- Fast loading: Optimize product images

## Design Principles
1. **Immediate Clarity:** User knows instantly this is a bakery and how to contact
2. **Visual Appetite Appeal:** Product images create desire and authenticity
3. **Single Purpose:** Everything drives to WhatsApp contact
4. **Warm & Inviting:** Color palette and imagery create comfort and tradition
5. **Mobile Excellence:** Most users will access via phone while searching for bakery