---
name: "Pimenta Urbana — Tray Eyewear"
description: "High-contrast urban eyewear e-commerce design system inspired by Chilli Beans, built for Tray storefronts with vivid cherry red accents, near-black ink, and expressive Chivo + Montserrat typography."
---

## Overview

**Pimenta Urbana** is a high-energy, street-ready eyewear e-commerce design system tailored for Tray storefronts. Inspired by Chilli Beans, it pairs crisp daylight product canvases with unapologetic cherry-red calls to action, near-black editorial framing, and pill-accented interactive controls. Designed for streetwear and festival shoppers comparing sunglasses, prescription frames, and limited artist drops, the system balances bold lookbook storytelling with fast, scannable SKU comparison—highlighting Pix discounts and interest-free installments at a glance.

## Colors

The palette pairs a vivid cherry red (`#A20026` / `#CC1236`) primary with deep near-black charcoal (`#1A1C1D`) and crisp neutral surfaces (`#FFFFFF`, `#F9F9FA`, `#F3F3F4`) so eyewear silhouettes and tinted lenses pop without visual noise.

- **Primary & Primary Container:** Drives primary "Comprar" CTAs, active drop badges, and promotional highlights.
- **Inverse Surface (`#2F3132`) & Dark Ink (`#1A1C1D`):** Frames announcement bars, category spotlights, and footer blocks for unmistakable retail contrast.
- **Tertiary (`#00585E`):** Reserved for Pix payment highlights and stock/shipping confirmations.

```yaml
colors:
  light:
    primary: "#A20026"
    on-primary: "#FFFFFF"
    primary-container: "#CC1236"
    on-primary-container: "#FFDFDE"
    secondary: "#5D5E60"
    on-secondary: "#FFFFFF"
    secondary-container: "#DFDFE0"
    on-secondary-container: "#616364"
    tertiary: "#00585E"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#00727A"
    on-tertiary-container: "#9FF4FC"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FA"
    on-background: "#1A1C1D"
    surface: "#F9F9FA"
    surface-dim: "#DADADB"
    surface-bright: "#F9F9FA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F3F4"
    surface-container: "#EEEEEF"
    surface-container-high: "#E8E8E9"
    surface-container-highest: "#E2E2E3"
    on-surface: "#1A1C1D"
    surface-variant: "#FFDAD9"
    on-surface-variant: "#5C3F3F"
    outline: "#906F6F"
    outline-variant: "#E5BDBC"
    inverse-surface: "#2F3132"
    inverse-on-surface: "#F1F0F2"
    inverse-primary: "#FFB3B3"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB3B3"
    on-primary: "#680015"
    primary-container: "#CC1236"
    on-primary-container: "#FFDFDE"
    secondary: "#C6C6C7"
    on-secondary: "#2F3132"
    secondary-container: "#454748"
    on-secondary-container: "#B4B5B6"
    tertiary: "#7FD4DC"
    on-tertiary: "#00363B"
    tertiary-container: "#00727A"
    on-tertiary-container: "#9FF4FC"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121415"
    on-background: "#E2E2E3"
    surface: "#121415"
    surface-dim: "#121415"
    surface-bright: "#38393A"
    surface-container-lowest: "#0C0E0F"
    surface-container-low: "#1A1C1D"
    surface-container: "#1E2021"
    surface-container-high: "#282A2B"
    surface-container-highest: "#333536"
    on-surface: "#E2E2E3"
    surface-variant: "#5C3F3F"
    on-surface-variant: "#E5BDBC"
    outline: "#AC8888"
    outline-variant: "#5C3F3F"
    inverse-surface: "#E2E2E3"
    inverse-on-surface: "#2F3132"
    inverse-primary: "#BF002F"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Chivo** leads all display banners, collection titles, and section headers with punchy grotesque authority. **Montserrat** handles product titles, navigation, Pix/installment pricing, and body copy with crisp geometric legibility. **Source Code Pro** formats SKU codes, promo coupon tags, and technical frame measurements.

```yaml
typography:
  display-lg:
    fontFamily: "Chivo"
    fontSize: 56px
    fontWeight: 900
    lineHeight: 60px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Chivo"
    fontSize: 32px
    fontWeight: 900
    lineHeight: 36px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Chivo"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Chivo"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Chivo"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Chivo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Montserrat"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.3px
  label-md:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop storefronts use a **Fixed-Max-Width Grid** (`1280px` container, `1440px` full-bleed hero banners) with a 12-column structure and 4-column product grids (`gap-lg` = 24px). A strict 8px base rhythm keeps product cards, filter bars, and promo banners aligned across every Tray template section.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and crisp **1px low-contrast outlines** rather than heavy drop shadows. Product cards sit on `surface-container-lowest` (`#FFFFFF`) over `surface` (`#F9F9FA`) or `surface-container-low` (`#F3F3F4`) bands, with hover states subtly shifting border contrast and image scale. Sticky headers use solid surface fills without backdrop blur.

## Shapes

A **pill-accented modern** shape language: product cards and editorial banners use crisp `8px` (`DEFAULT`) or `12px` (`md`) corners, while filter chips, collection tabs, badges, and primary CTAs use full pill radii (`9999px`) for tactile, fast-scanning retail energy.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is snappy and responsive: hover transitions on product cards, color swatches, and pill tabs complete in `150ms` with `ease-out`, while mega-menu or drawer reveals decelerate smoothly over `220ms`. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direto, urbano e confiante em português do Brasil ("Drop da semana", "No Pix com desconto", "Ver coleção"). Sem jargão corporativo.
- **Capitalisation:** Sentence case para títulos de produtos e descrições; uppercase curto apenas em micro-selos (`LANÇAMENTO`, `POLARIZADO`) e código de cupom.
- **Numbers & Currency:** Sempre no formato brasileiro (`R$ 299,90 no Pix`, `ou 6x de R$ 54,98 sem juros`, SKUs em fonte monoespaçada como `OC.PU.4821-0101`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
