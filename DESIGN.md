# Design Brief — Home Interiors False Ceiling & Electrician Contractor

## Aesthetic Direction
Luxury-minimalist with editorial warmth. Premium Indian interior contractor aesthetic — white space, sophisticated color, professional trust. Differentiation: deep blue + warm gold without cliché. Clean, confident, lead-focused.

## Color Palette (OKLCH)

| Token | OKLCH | Purpose | Dark Mode |
|-------|-------|---------|-----------|
| Primary (Dark Blue) | `0.32 0.16 254` | Trust, nav, CTAs | `0.75 0.14 254` |
| Accent (Gold) | `0.68 0.15 75` | Highlights, accent borders | `0.72 0.14 75` |
| Background | `0.99 0.005 270` | Page bg, cards | `0.145 0 0` |
| Foreground | `0.25 0.02 254` | Text primary | `0.95 0.01 270` |
| Muted | `0.88 0.01 260` | Secondary text, borders | `0.22 0.01 260` |
| Destructive | `0.55 0.22 25` | Error, warnings | `0.65 0.19 22` |

## Typography

| Layer | Font | Scale | Usage |
|-------|------|-------|-------|
| Display | Fraunces (serif) | 5xl–7xl | Hero, section titles, brand moments |
| Body | General Sans (sans) | sm–lg | Body copy, UI labels, buttons |
| Mono | System mono | sm–base | Code, data displays |

## Structural Zones

| Zone | Background | Border | Treatment | Spacing |
|------|-----------|--------|-----------|---------|
| Header | `primary` | `border-b border-accent/20` | Sticky, white text, shadow on scroll | `py-4 md:py-6` |
| Hero | `background` | None | Full viewport, centered, gradient text accent | `py-20 md:py-32` |
| Service Cards | `card` | `border border-muted/40` | Elevated shadow, hover lift, gold icon border | `p-6 md:p-8` |
| Gallery | `background` | None | 4-col grid, smooth zoom on hover, overlay titles | `gap-4 md:gap-6` |
| Contact Section | `secondary/5` | `border-t border-muted` | Two-column (form + map), relaxed padding | `py-16 md:py-24` |
| Footer | `primary` | `border-t border-accent/20` | White text, mirrored header, centered | `py-8 md:py-12` |

## Component Patterns

**CTAs**: All buttons use `.btn-primary`, `.btn-secondary`, or `.btn-accent`. Hover → scale 1.05 + shadow deepens. Active → scale 0.95. Smooth transition at 0.3s cubic-bezier(0.4,0,0.2,1).

**Cards**: `.card-elevated` with `shadow-md` baseline, hover → `shadow-lg`. Accent color on service icons (gold border or text).

**Typography Hierarchy**: H1 = `hero-text` (5xl–7xl, display font). H2 = `section-title` (4xl–5xl, display). Paragraph = `section-subtitle` (lg–xl) for intro text, `text-base` for body.

**Gallery Grid**: 1-col mobile, 2-col tablet, 4-col desktop. Images: `hover:scale-108 transition-smooth`. Overlay with gold accent text on hover.

## Motion & Animations

| Element | Trigger | Animation | Duration |
|---------|---------|-----------|----------|
| Sections | Scroll into view | `fadeIn` (translateY + opacity) | 0.6s ease-out |
| Cards | Hover | `scale-105` | 0.3s smooth |
| Gallery | Hover | `scale-108` | 0.3s smooth |
| Buttons | Hover | `scale-105` shadow deepen | 0.3s smooth |
| Loading | Page load | `slideUp` staggered | 0.7s ease-out |

## Elevation & Depth

**Shadow hierarchy**: `shadow-subtle` (light borders), `shadow-sm` (muted text), `shadow-md` (card baseline), `shadow-lg` (card hover), `shadow-elevated` (modals, focus states). Never use pure drop shadows — all shadows include blue tint for cohesion.

**Depth layers**: Cards float slightly above background via `shadow-md`. On hover, `shadow-lg` increases perceived lift. Modals/popovers use `shadow-elevated` with backdrop blur for maximum separation.

## Spacing & Rhythm

Mobile-first: base spacing = `4px`. Cards/sections use `p-6` (24px) mobile, scale to `p-8` (32px) on desktop. Vertical rhythm: sections spaced `py-16 md:py-24` for breathing room. Tighter on mobile (`py-12`).

## Constraints & Guardrails

- No pure black or pure white text — use `foreground` and `primary` tokens.
- No generic blue CTAs — accent only appears on hero hero moments, CTAs, and service icons.
- Radii: `rounded-lg` (12px) standard, `rounded-full` for avatars/badges only. No circular cards.
- Animations: Scroll-triggered fade-ins only; no auto-playing carousels or infinite loops.
- Borders: Muted color at `border-muted/40` to avoid harsh lines on light bg.

## Signature Detail

**Gold accent text within hero heading**: Key words like "Expert," "Interior Solutions" render in gold (`gold-accent` utility). Creates visual anchor without overwhelming the page. Appears on service category headings and form success states as well.
