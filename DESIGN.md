---
name: Chinphone
description: Premium mobile store & repair booking — dark gold luxury theme
colors:
  primary: "#d4af37"
  primary-light: "#f0c96b"
  primary-deep: "#8f7320"
  neutral-bg: "#07070b"
  neutral-bg-2: "#0b0c11"
  neutral-panel: "#0f1016"
  neutral-panel-2: "#14151c"
  neutral-ink: "#f5f2ea"
  neutral-ink-2: "#d9d5cb"
  neutral-muted: "#9b9aa6"
  success: "#45d99b"
  danger: "#ff6f6f"
  warning: "#ffc46b"
typography:
  display:
    fontFamily: "Playfair Display, Noto Serif Thai, Georgia, serif"
    fontSize: "clamp(2.05rem, 4.4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Noto Sans Thai, IBM Plex Sans Thai, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 1.95rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Noto Sans Thai, IBM Plex Sans Thai, Segoe UI, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Noto Sans Thai, IBM Plex Sans Thai, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Noto Sans Thai, IBM Plex Sans Thai, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  sm: "12px"
  md: "20px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "22px"
  lg: "26px"
  xl: "62px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#171103"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-light}"
    textColor: "#171103"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-ghost:
    backgroundColor: "rgba(212, 175, 55, 0.05)"
    textColor: "{colors.primary-light}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.neutral-panel}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.md}"
    padding: "26px"
  input:
    backgroundColor: "#0a0b10"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "#171103"
    rounded: "{rounded.pill}"
    padding: "5px 11px"
---

# Design System: Chinphone

## Overview

**Creative North Star: "The Obsidian Curator"**

Chinphone's design system is built on deep obsidian surfaces punctuated by warm gold — a luxury aesthetic that signals premium curation without excess. The system prioritizes dark, immersive backgrounds with carefully controlled gold accents that guide attention. Every surface uses subtle depth through layered gradients and glows rather than heavy shadows, creating a sense of quiet luxury. The design language is deliberately restrained: gold appears only where it earns attention (CTAs, active states, prices), making its rarity the point.

**Key Characteristics:**
- Obsidian background (`#07070b`) with layered radial gradients for depth
- Gold (`#d4af37`) used sparingly as the sole accent — rarity is the point
- Playfair Display serif for display headlines, Noto Sans Thai for body
- Pill-shaped buttons and badges with gradient fills
- Glassmorphism on header (backdrop-blur + saturation)
- Product cards with radial gold glow on media area
- Repeating grid pattern as subtle background texture

## Colors

The palette is intentionally minimal: one accent (gold) on a deep obsidian base. Warm neutrals (cream ink tones) soften the darkness. Green and red serve functional roles only.

### Primary
- **Deep Gold** (#d4af37 / oklch(75% 0.13 85)): Used on CTAs, active nav states, prices, and key interactive elements. Its scarcity across the interface is deliberate — when gold appears, it signals importance.
- **Champagne Gold** (#f0c96b / oklch(83% 0.12 85)): Lighter gold for hover states, gradient endpoints, and secondary emphasis.
- **Antique Gold** (#8f7320 / oklch(55% 0.11 85)): Deep gold for gradient starts and subdued gold elements.

### Neutral
- **Obsidian** (#07070b / oklch(5% 0.01 270)): Primary background. Near-black with a cool undertone.
- **Obsidian 2** (#0b0c11 / oklch(7% 0.01 270)): Secondary background layer.
- **Panel** (#0f1016 / oklch(8% 0.01 270)): Card and panel backgrounds.
- **Panel 2** (#14151c / oklch(10% 0.01 270)): Elevated panel backgrounds.
- **Cream Ink** (#f5f2ea / oklch(96% 0.01 85)): Primary text on dark backgrounds.
- **Cream Ink 2** (#d9d5cb / oklch(87% 0.01 85)): Secondary text.
- **Muted** (#9b9aa6 / oklch(68% 0.02 270)): Tertiary text, captions, placeholders.

### Functional
- **Success Green** (#45d99b / oklch(78% 0.17 155)): Success states, available stock indicators.
- **Danger Red** (#ff6f6f / oklch(72% 0.17 25)): Error states, out-of-stock, cancellation.
- **Warning Amber** (#ffc46b / oklch(82% 0.14 75)): Low stock warnings, caution states.

### Named Rules
**The Rarity Rule.** Gold appears on ≤15% of any given screen surface. Its scarcity is the point — when gold appears, it signals action or value. Never use gold for decorative borders or backgrounds.

**The Obsidian Depth Rule.** Background depth comes from layered radial gradients (gold glow + blue accent glow + grid pattern), not from box-shadows on containers. Shadows are reserved for floating elements (header, chips, modals).

## Typography

**Display Font:** Playfair Display (with Noto Serif Thai, Georgia fallback)
**Body Font:** Noto Sans Thai (with IBM Plex Sans Thai, Segoe UI, system-ui fallback)

**Character:** Playfair Display brings editorial elegance to headlines, while Noto Sans Thai ensures Thai readability across all weights. The pairing balances luxury (serif display) with accessibility (sans body). Gold gradient text on hero headlines creates the signature premium look.

### Hierarchy
- **Display** (700, clamp(2.05rem, 4.4vw, 3.5rem), 1.16): Hero headlines. Used once per page. Gold gradient clip-text effect.
- **Headline** (700, clamp(1.4rem, 2.4vw, 1.95rem), 1.25): Section titles. Followed by gold underline accent (54px, 2px).
- **Title** (700, 1.15rem, 1.25): Card titles, product names, component headers.
- **Body** (400, 1rem, 1.65): Paragraph text, descriptions, form labels. Max 48ch for hero copy.
- **Label** (700, 0.72rem, 1.2, 0.16em letter-spacing, uppercase): Pills, badges, brand names, section subtitles.

### Named Rules
**The Serif-Sans Split Rule.** Playfair Display is reserved for display-level headlines only. All other text uses the sans stack. Never use serif for body, labels, or UI chrome.

**The Gold Text Rule.** Gold gradient text (`linear-gradient(100deg, #fbe8b0, #d4af37 55%, #b8922c)`) is used only on hero h1 and stat numbers. Do not apply to section titles or card text.

## Layout

The layout uses a centered container (max 1200px, 92vw on smaller screens) with generous vertical spacing. Sections are separated by 62px padding. The hero uses a 2-column grid (1.08fr / 0.92fr) with a 40px gap. Product grids use 4 columns (grid-4) or 3 columns (grid-3) with 22px gaps. The header is sticky with backdrop blur. Responsive behavior collapses to fewer columns on smaller screens.

### Spacing Rhythm
- Section padding: 62px vertical
- Card padding: 26px
- Grid gaps: 22px
- Component gaps: 4–12px
- Button padding: 12px 24px (standard), 8px 16px (small)

### Named Rules
**The 92vw Container Rule.** Content never touches screen edges — minimum 4vw margin on each side via `width: min(1200px, 92vw)`.

## Elevation & Depth

Depth is conveyed primarily through layered background gradients (radial gold glow, blue accent glow, repeating grid pattern) rather than box-shadows on containers. Shadows are reserved for floating elements: header (backdrop-blur), chips, modals, and hover states on interactive cards. Product cards use a subtle glow shadow on hover (`0 0 0 1px rgba(212,175,55,0.35), 0 18px 50px rgba(212,175,55,0.14)`).

### Shadow Vocabulary
- **Card rest** (`0 24px 60px rgba(0,0,0,0.55)`): Base card shadow, always present on panels.
- **Card hover glow** (`0 0 0 1px rgba(212,175,55,0.35), 0 18px 50px rgba(212,175,55,0.14)`): Interactive card hover state.
- **Header** (`backdrop-filter: blur(18px) saturate(140%)`): Sticky header with glass effect.
- **Button gold** (`0 12px 30px rgba(212,175,55,0.28)`): Gold CTA button shadow.
- **Button gold hover** (`0 16px 40px rgba(212,175,55,0.4)`): Gold CTA hover state.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest with background gradients providing depth. Shadows appear only as a response to state (hover, elevation, focus) or on floating elements (header, modals, chips).

## Shapes

The form language uses generous rounding: 20px for cards/panels, 12px for inputs/buttons (small), and 999px (pill) for buttons, badges, and chips. Borders are thin (1px) with gold-tinted or white-transparent colors. Product media areas use radial gradients for subtle highlighting.

## Components

### Buttons
- **Shape:** Pill (999px radius), 12px 24px padding, 700 weight
- **Primary (Gold):** Gold gradient background (`#f6d98a → #d4af37 → #a9871f`), dark text (`#171103`), shadow `0 12px 30px rgba(212,175,55,0.28)`. The signature CTA.
- **Ghost:** Transparent background, gold border (`rgba(212,175,55,0.4)`), gold text. For secondary actions.
- **Navy:** Dark blue background (`#161b2c`), gold text, gold border. For tertiary actions on dark surfaces.
- **Outline Light:** White-transparent border and text on hero. For hero secondary CTA.
- **Hover:** translateY(-1px) lift + enhanced shadow. Focus: 2px gold outline with 3px offset.
- **Disabled:** 42% opacity, no transform, no shadow.

### Cards / Containers
- **Corner Style:** 20px radius
- **Background:** Linear gradient (`rgba(23,24,32,0.95) → rgba(10,11,15,0.98)`)
- **Border:** 1px solid `rgba(255,255,255,0.08)` (soft white)
- **Shadow:** `0 24px 60px rgba(0,0,0,0.55)` at rest
- **Hover:** Border shifts to `rgba(212,175,55,0.45)`, glow shadow activates, translateY(-4px)
- **Internal Padding:** 26px
- **Product Media:** Radial gold glow (`rgba(212,175,55,0.14)`) centered, gradient overlay

### Chips / Tags
- **Style:** Pill (999px), 8px 16px padding, 0.84rem font
- **Default:** Transparent bg, white-transparent border, ink-2 text
- **Active:** Gold gradient background, dark text, 700 weight
- **Hover:** Gold border + gold text

### Inputs / Fields
- **Style:** 12px radius, dark bg (`#0a0b10`), 1px solid `rgba(255,255,255,0.08)` border, 11px 14px padding
- **Focus:** Gold border (`rgba(212,175,55,0.6)`) + gold glow ring (`0 0 0 3px rgba(212,175,55,0.14)`)
- **Select:** Custom dropdown arrow using gold CSS gradients
- **Date inputs:** Dark color-scheme

### Navigation
- **Style:** Pill links (999px radius), 9px 13px padding
- **Default:** ink-2 text, transparent bg
- **Hover:** Gold text + gold-tinted bg (`rgba(212,175,55,0.08)`)
- **Active:** Gold text + gold-tinted bg (`rgba(212,175,55,0.12)`) + inset gold border

### Badges
- **Style:** Pill (999px), 5px 11px padding, 0.68rem, 700 weight, 0.06em letter-spacing
- **Default:** White-transparent bg (`rgba(255,255,255,0.1)`), ink text, white-transparent border
- **Hot/Primary:** Gold gradient background, dark text, no border

### Grade Badges (Used Phones)
- **Style:** Pill, 5px 11px padding, 0.7rem, 800 weight
- **Grade A:** Gold text on dark bg with gold border
- **Grade B:** Lighter gold text
- **Grade C:** Amber text with amber border

## Do's and Don'ts

### Do:
- **Do** use gold exclusively for interactive/important elements (CTAs, active states, prices, badges). Rarity is the point.
- **Do** use Playfair Display only for display-level hero headlines. All other text uses the sans stack.
- **Do** use the obsidian background with layered radial gradients for depth. Never use flat solid colors for page background.
- **Do** use pill (999px) radius for all buttons, badges, and chips. Cards use 20px, inputs use 12px.
- **Do** use the gold gradient text effect only on hero h1 and stat numbers.
- **Do** provide gold focus rings on all interactive elements (2px solid gold-2, 3px offset).
- **Do** use the repeating grid pattern (76px) as subtle background texture at 2.2% white opacity.

### Don't:
- **Don't** use gold for decorative borders, backgrounds, or non-interactive elements. Gold is functional, not decorative.
- **Don't** use serif fonts for body text, labels, or UI chrome. Playfair Display is display-only.
- **Don't** apply box-shadows to containers at rest. Shadows are for floating elements and hover states only.
- **Don't** use pure black (#000000) for backgrounds. The base is obsidian (#07070b) with cool undertones.
- **Don't** use more than one accent color. Gold is the sole accent; green and red are functional-only.
- **Don't** reduce gold opacity below 0.08 for background tints. Below this threshold, gold becomes invisible on obsidian.
- **Don't** use border-radius values other than 12px (inputs), 20px (cards), or 999px (pills). These three values define the shape language.