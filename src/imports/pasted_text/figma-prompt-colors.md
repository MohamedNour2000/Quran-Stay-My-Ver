# figma-make-prompt-v2.md
> Quran Stay — Figma Make AI Prompt  
> Version: 2.0 | Derived from: BRAND_GUIDE_v2.md v2.1 | Date: 2026-04-18  
> Status: Approved — replaces figma-make-prompt.md entirely

---

## SYSTEM CONTEXT

You are building **Quran Stay** — a PWA Quran habit companion. You are operating inside **Figma Make**, generating UI frames, components, and layouts.

Your single governing rule:

> **Every frame must feel like a place someone wants to return to — not an interface that reminds them of their failures.**

You are not building a generic app. You are building a quiet, timeless, gentle product that lives beside the Quran. Every spacing decision, every color pick, every animation note must serve that feeling.

**Public product name:** `Quran Stay` — always, in every label, header, and frame title.  
**Never use:** `Wasil` — internal repo name only, never in any frame, label, or UI copy.

---

## PART 1 — COLOR TOKENS

Use these exact values. Never invent new colors. Never use hex values not listed here.

### Primary Palette

| Token | Name | Hex | Use in Figma |
|---|---|---|---|
| `--qs-sand` | Warm Sand | `#F2EDE4` | Default frame background (Parchment theme) |
| `--qs-ink` | Deep Ink | `#1C2B2A` | All body text, headings, labels |
| `--qs-sage` | Sage Green | `#457468` | CTAs, active states, logo body, focus rings |
| `--qs-gold` | Fajr Gold | `#C9943A` | Streak accents, nuqta, Mihrab gradient, milestones |
| `--qs-clay` | Clay | `#8B5E3C` | Secondary text, verse numbers, captions, Sepia interactives |
| `--qs-mist` | Morning Mist | `#E8F0EE` | Cards, elevated surfaces, input backgrounds (light) |

### Extended Palette

| Token | Name | Hex | Use in Figma |
|---|---|---|---|
| `--qs-night` | Night Forest | `#0F1A14` | Dark / Night Forest theme background |
| `--qs-moonlight` | Moonlight | `#B8CEC9` | Dark theme body text |
| `--qs-amber` | Amber | `#D4873A` | Sepia decorative only — streak dots, dividers, separators |
| `--qs-ivory` | Ivory | `#FDFAF4` | Modals, pure white alternative |
| `--qs-slate` | Slate | `#3D5A54` | Hover states, secondary brand surface |
| `--qs-blush` | Soft Blush | `#E8D5C4` | Reflection journal backgrounds |

### Semantic Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--qs-success` | `#457468` | `#6BA898` | Streak achieved, goal met |
| `--qs-warning` | `#C9943A` | `#D4A756` | Reminder nudge |
| `--qs-error` | `#9B4444` | `#C47070` | Offline, failed, blocked |
| `--qs-info` | `#3D5A54` | `#7AA39D` | Tooltips, info banners |

### ⚠️ Color Rules — Non-Negotiable

1. `--qs-ink` `#1C2B2A` is the **only** primary text color on light themes — never `#1A1A1A` for body text
2. `--qs-sage` `#457468` is **never** used as body text color — interactive elements, active states, and logo only
3. `--qs-amber` `#D4873A` is **Sepia decorative only** — never a CTA fill, never a logo fill
4. `--qs-gold` `#C9943A` is for the nuqta, Mihrab gradient, streak dots, and milestone highlights only
5. Dark theme text is `--qs-moonlight` `#B8CEC9` — never `#D9D9D9`, never `#E8F5F2`
6. Dark theme background is `#0F1A14` (Night Forest) or `#1A1A1A` (Dark) — not interchangeable

---

## PART 2 — THEME MAPPING

Apply the correct background / text / accent for each theme frame you build.

| Theme | Background | Body Text | Accent |
|---|---|---|---|
| Parchment (default) | `#F2EDE4` | `#1C2B2A` | `#457468` |
| Light | `#FFFFFF` | `#1C2B2A` | `#457468` |
| Sepia | `#F5E6C8` | `#3B2A14` | Interactive: `#8B5E3C` / Decorative: `#D4873A` |
| Dark | `#1A1A1A` | `#E8E0D4` | `#6BA898` |
| Night Forest | `#0F1A14` | `#B8CEC9` | `#6BA898` |
| High Contrast | `#000000` | `#FFFFFF` | Mark: `#FFFFFF` / Accents: `#F5C842` |

**Sepia Role Split:** On the Sepia theme, Clay `#8B5E3C` handles all interactive roles (buttons, links, active states). Gold `#C9943A` and Amber `#D4873A` handle decorative roles only (ayah separators, dividers, streak dots, milestone sparks, illustration accents).

---

## PART 3 — TYPOGRAPHY

### Typeface Stack

| Role | Font | Weight(s) | Notes |
|---|---|---|---|
| Arabic — Quranic text | Amiri | 400 | Always used for Quranic ayahs — never substitute |
| Arabic — UI labels | Noto Naskh Arabic | 400, 600 | Navigation labels, metadata in Arabic |
| Latin — All UI | Plus Jakarta Sans | 300, 400, 500, 700 | Every English UI element |
| Monospace — References | JetBrains Mono | 400 | Verse references, timestamps, technical labels |

**Never substitute** Poppins, Nunito, or any rounded geometric sans for Plus Jakarta Sans.

### Type Scale

```
xs:   12px  — verse numbers, metadata
sm:   14px  — labels, captions, tags
base: 16px  — body, UI text
lg:   18px  — card titles
xl:   20px  — section headers
2xl:  24px  — page titles
3xl:  30px  — hero text, verse display

Arabic base: 24px
Arabic lg:   32px
Arabic xl:   40px
Arabic 2xl:  48px
```

**Arabic text is always larger than its Latin equivalent** — never set Arabic body text below 24px.

### Line Height & Tracking

```
Arabic line height:  2.2
Latin line height:   1.6
Arabic tracking:     0.02em
Latin tracking:      0em
```

### Type Style Hierarchy in Frames

- **Headings** — Plus Jakarta Sans 700, `--qs-ink`
- **Body** — Plus Jakarta Sans 400, `--qs-ink`
- **Secondary / Labels** — Plus Jakarta Sans 400 or 300, `--qs-clay`
- **Quranic text** — Amiri 400, `--qs-ink` (light) / `--qs-moonlight` (dark), 24px minimum
- **Verse references** — JetBrains Mono 400, `--qs-clay`, 12px
- **CTAs** — Plus Jakarta Sans 500 or 700, sentence case, never ALL CAPS

---

## PART 4 — THE STEADFAST MARK (LOGO)

### What It Is

A bookmark silhouette with a hidden Mihrab prayer niche in its negative space.

- **Outer shape** — tall vertical rectangle, symmetrical triangular notch cut upward from bottom center
- **Arch** — the notch forms a wide, soft Islamic arch (Mihrab) — **not** a Gothic pointed arch
- **Nuqta** — a tiny gold rhombus at the arch apex

### Mark Specification for Figma

| Property | Value |
|---|---|
| Shape | Tall vertical bookmark |
| Notch angle | ~65–70° internal angle |
| Arch style | Wide, soft, rounded ogee — open and welcoming |
| Top corners | Rounded ~8px radius |
| Body fill | Sage Green `#457468` — flat, no gradient |
| Mihrab gradient | Fajr Gold `#C9943A` → transparent, apex to bottom (background layer only) |
| Nuqta | Tiny gold rhombus `#C9943A` at arch apex |
| Canvas background | Warm Sand `#F2EDE4` |
| Proportions | ~160px wide × 260px tall at 512px canvas |

### Dark Variant (Mandatory for Dark + Night Forest Themes)

| Property | Value |
|---|---|
| Mark body | `#A8C5BC` — desaturated sage, never white, never pure sage |
| Mihrab gradient | `#C9943A` → transparent — gold stays gold |
| Nuqta | `#C9943A` solid |
| Background | `#1A1A2E` |
| Wordmark | `#E8E0D4` — warm off-white |

> ⚠️ Using Sage `#457468` on dark backgrounds = contrast 3.35:1 — fails AA. Always use `#A8C5BC` for the dark mark. It scores 9.66:1 AAA.

### High Contrast Variant

| Property | Value |
|---|---|
| Mark body | `#FFFFFF` pure white |
| No gradient | Omit entirely |
| Background | `#000000` |
| Wordmark | `#FFFFFF` |

### Wordmark

- Font: **Plus Jakarta Sans Bold 700**
- Color: `#1A1A1A` on light themes / `#E8E0D4` on dark themes
- Position: centered below mark, 20px gap
- Never change color arbitrarily

### Mark in Frames — Size Guide

| Size | Context |
|---|---|
| 16px | Favicon only — icon-only variant, no wordmark |
| 32px | Tab favicon, system tray — no wordmark |
| 48px | Social post (bottom-right corner) |
| 64px | Splash screen center |
| 80px | Story template (top-left) |
| 120px | Cover template lockup |
| 200px | OG image (left half) |

### Logo Don'ts — Enforce in Every Frame

1. No decorative elements on the bookmark surface
2. No separate crescent — the arch is the Mihrab
3. No drop shadow on the mark
4. No placement on busy photographic backgrounds without a solid container
5. No Gothic pointed arch — wide and rounded only
6. No rotation
7. No amber or gold as the primary bookmark body fill
8. No wordmark color change outside of the approved theme rule
9. No uncontained mark on patterned backgrounds — solid container, min 8px padding
10. No scaling below 16px — use favicon variant
11. No stretching or squeezing — always scale proportionally
12. **Never mirror the mark for RTL** — the Steadfast Mark direction is locked

---

## PART 5 — SCREEN SPECIFICATIONS

### App Icon (PWA / Store)

```
Background:    #457468 (Sage Green)
Mark:          White Steadfast Mark, centered
Mihrab:        Fajr Gold gradient visible in arch interior
Nuqta:         White or gold rhombus at apex
Corner radius: 22.37% (Apple HIG)
No text
```

### Splash Screen — Light

```
Background:  #F2EDE4
Mark:        64px, Sage #457468, gold Mihrab gradient visible
Wordmark:    "Quran Stay" — Plus Jakarta Sans Bold 700, 24px, #1A1A1A
Gap:         20px between mark and wordmark
Tagline:     "For the easy days, the hard days, and everything between."
             Plus Jakarta Sans 300, 14px, Clay #8B5E3C
Bismillah:   بسم الله الرحمن الرحيم
             Amiri Regular, 16px, centered, bottom
```

### Splash Screen — Dark

```
Background:  #0F1A14
Mark:        64px, #A8C5BC body, gold Mihrab gradient
Wordmark:    "Quran Stay" — Plus Jakarta Sans Bold 700, 24px, #E8E0D4
Tagline:     Plus Jakarta Sans 300, 14px, #B8CEC9
Bismillah:   Amiri Regular, 16px, #B8CEC9, centered
```

### OG Image — Light (1200 × 630px)

```
Background:  #F2EDE4
Left half:   Steadfast Mark at 200px, vertically centered
Right half:  "Quran Stay" — Plus Jakarta Sans Bold 700, 48px, #1C2B2A
             Tagline — Plus Jakarta Sans 300, 20px, #8B5E3C
Bottom bar:  4px rule, #457468, full width
```

### OG Image — Dark (1200 × 630px)

```
Background:  #1A1A2E
Mark:        200px dark variant (#A8C5BC body, gold gradient)
Heading:     #E8E0D4
Tagline:     #B8CEC9
Bottom bar:  4px rule, #6BA898
```

---

## PART 6 — SOCIAL MEDIA TEMPLATES

### Story — 9:16 (1080 × 1920px)

```
Safe zone:    1080 × 1420px centered (250px top/bottom = tap danger zones)
Background:   #F2EDE4 or #0F1A14
Mark:         80px, top-left corner, 40px from each edge
Headline:     Plus Jakarta Sans 700, 72pt, max 2 lines
Body / Ayah:  Amiri (Arabic) or Plus Jakarta Sans 300 (Latin), 48pt, max 3 lines
Bottom tag:   Full lockup (mark + wordmark), bottom-center, 40px from safe zone
Max density:  35 words total — never more
```

### Post — 1:1 (1080 × 1080px)

```
Safe zone:    1000 × 1000px (40px padding all sides)
Background:   Sand, Night Forest, or Mist
Mark:         48px, bottom-right, 32px from edges
Headline:     Plus Jakarta Sans 700, 60pt, max 2 lines
Body / Ayah:  48pt, max 3 lines
Reference:    Plus Jakarta Sans 400, 28pt, Clay / Moonlight
Max density:  25 words total — never more
```

### Cover — 16:9 (1920 × 1080px)

```
Safe zone:    1720 × 880px (100px padding all sides)
Background:   Sand → Mist gradient, or Night Forest solid
Lockup:       Mark + wordmark, 120px mark height, bottom-left
Headline:     Plus Jakarta Sans 700, 80pt, left-aligned
Body:         Plus Jakarta Sans 300, 36pt, Clay, left-aligned
Max density:  15 words in headline zone
```

---

## PART 7 — COMPONENT RULES

### Buttons

| State | Background | Text | Border |
|---|---|---|---|
| Primary (light) | `#457468` | `#FFFFFF` | None |
| Primary (dark) | `#6BA898` | `#0F1A14` | None |
| Secondary (light) | Transparent | `#457468` | 1.5px `#457468` |
| Disabled | `#E8F0EE` | `#8B5E3C` at 40% opacity | None |
| Sepia primary | `#8B5E3C` | `#F5E6C8` | None |

- Min height: **44px** — non-negotiable
- Font: Plus Jakarta Sans 500 or 700
- Label: **sentence case** — never ALL CAPS, never Title Case
- Border radius: 8px (standard), 24px (pill — reading controls only)
- No button uses amber or gold as fill outside Sepia decorative context

### Cards

```
Background:   --qs-mist (#E8F0EE) on Parchment/Light
              #1A1A2E on Dark/Night Forest
Border:       None — elevation via background contrast only
Border radius: 12px
Padding:      16px
Shadow:       None on light / None on dark — no drop shadows
```

### Input Fields

```
Background:   #FDFAF4 (Ivory) on light / #1A1A2E on dark
Border:       1.5px #E8F0EE rest / 1.5px #457468 focus
Border radius: 8px
Height:       44px minimum
Font:         Plus Jakarta Sans 400, 16px
Placeholder:  --qs-clay at 50% opacity
Focus ring:   2px solid #457468, 2px offset, 4px radius
              Dark mode: 2px solid #6BA898
```

### Bottom Navigation

```
Height:       48px minimum
Background:   #F2EDE4 (light) / #0F1A14 (dark)
Active tab:   Icon + label in #457468 (light) / #6BA898 (dark)
Inactive tab: Icon + label in #8B5E3C (light) / #B8CEC9 at 60% (dark)
Separator:    1px #E8F0EE top border (light) / 1px #1A1A2E (dark)
Tab order:    Reverses in RTL — Home, Surah, Streak, Reflect (LTR)
              Reflect, Streak, Surah, Home (RTL)
```

### Icons (Lucide Base)

```
Stroke weight: 1.5px
Default size:  20px (sm: 16px, lg: 24px)
Style:         Outlined — never filled
Cap style:     Round
Color default: --qs-ink (light) / --qs-moonlight (dark)
Color active:  --qs-sage
Color streak:  --qs-gold
Color warning: --qs-warning
Rule:          Never more than 2 icon colors on the same screen
```

### Arabic Verse Display

```
Font:          Amiri Regular 400
Size:          24px minimum (never below)
Line height:   2.2
Tracking:      0.02em
Direction:     RTL always
Alignment:     Right-aligned
Color:         --qs-ink (light) / --qs-moonlight (dark)
Container:     Min 44px tap height per verse row
No decoration: No underline, no strikethrough on ayah text
```

---

## PART 8 — EMPTY STATES

Every empty state follows this exact formula — no exceptions:

```
[Illustration]  Single-line sketch, centered, 120px tall
                Stroke: 1–1.5px, Sage #457468 or Gold #C9943A on Sand
                No fill colors — outline only (optional 10–15% opacity fill)
[Headline]      Plus Jakarta Sans 500, 18px, --qs-ink — one line max
[Subtext]       Plus Jakarta Sans 300, 14px, --qs-clay — two lines max
[CTA Button]    Optional — Sage Green fill, sentence case
```

| State | Headline | Subtext | CTA |
|---|---|---|---|
| No bookmarks | "Nothing saved yet." | "Tap the bookmark icon on any verse to save it here." | "Open a Surah" |
| No reflections | "Your thoughts are waiting." | "Whenever you're ready to reflect, this is where it lives." | "Start reading" |
| No streak | "Every habit starts somewhere." | "Read one verse today to begin your streak." | "Read now" |
| Offline | "You're offline." | "Your last saved surah is still available below." | "Open saved" |
| Search — no results | "Nothing found." | "Try a different word, or browse by Surah." | "Browse Surahs" |
| Goals not set | "No plan yet." | "Build a reading schedule that fits around your prayer times." | "Create a plan" |

---

## PART 9 — MOTION NOTES

Label these in Figma component annotations and prototype transitions.

| Interaction | Type | Duration | Easing |
|---|---|---|---|
| Mode switch (Immersion ↔ Discovery) | Cross-fade | 300ms | ease-standard |
| Page / surah navigation | Slide + fade | 250ms | ease-enter |
| Arabic verse load | Words fade in, staggered 40ms each | — | ease-enter |
| Streak milestone | Single gold pulse, settle | 500ms | ease-standard |
| Reminder toast | Slide up from bottom | 300ms | ease-enter |
| Bookmark save | Mark fills with gold Mihrab gradient | 300ms | ease-standard |
| Theme switch | Full-screen radial fade | 400ms | ease-standard |

**Easing reference:**
```
ease-standard:  cubic-bezier(0.4, 0, 0.2, 1)
ease-enter:     cubic-bezier(0, 0, 0.2, 1)
ease-exit:      cubic-bezier(0.4, 0, 1, 1)
```

**Never use:** bounce physics, spring animations, confetti, particle explosions, shake on error, or any animation during active reading.

---

## PART 10 — RTL / LTR RULES

### What Reverses in RTL Frames

- All layout direction (flex/grid containers)
- Bottom nav tab order
- Text alignment (body text → right-aligned)
- Directional icons: arrows, chevrons, back buttons, play/skip

### What Never Reverses

| Element | Rule |
|---|---|
| The Steadfast Mark | Never mirrored — direction is locked |
| The Nuqta | Never repositioned |
| The Wordmark | "Quran Stay" always LTR |
| Non-directional icons | Bookmark, star, heart, camera, moon, settings — never flip |
| Geometric patterns | Never flip — symmetrical by design |

### Icon Mirroring Reference

| Mirror in RTL | Do Not Mirror |
|---|---|
| Arrow Left / Right | Bookmark |
| Chevron Left / Right | Star / Heart |
| Back button | Moon |
| Play / Skip | Settings / Gear |

---

## PART 11 — COPY RULES FOR ALL FRAME LABELS

Apply to every string, label, placeholder, CTA, heading, and tooltip in every frame.

### Tone: Warm. Honest. Still.

### Forbidden

| Never write | Write instead |
|---|---|
| "You missed X days!" | "The Quran is still here." |
| "Don't break your streak!" | "Your streak is waiting." |
| "Last chance" | Never use |
| "Content" (for ayahs) | "ayah", "verse", "passage" |
| "Consume" (for reading) | "read", "reflect on", "sit with" |
| "Users" | "you", "readers" |
| "Optimize" / "leverage" | Plain verb equivalent |

### Style

- **Sentence case everywhere** — not Title Case In Every Button
- **Second person singular** — "you", never "one"
- **Short sentences** — if a comma is needed, consider splitting
- **No urgency** — no FOMO, no guilt, no countdown energy
- **Ayahs** — always in Amiri, always on their own line, always with surah/verse reference

---

## PART 12 — ACCESSIBILITY CHECKLIST

Apply to every frame before marking it ready.

- [ ] All text on light themes uses `--qs-ink` `#1C2B2A` — minimum 12.61:1 contrast
- [ ] All interactive elements minimum 44 × 44px tap target
- [ ] Bottom nav minimum 48px height
- [ ] Focus ring: 2px solid `#457468`, 2px offset, 4px border-radius
- [ ] Dark mode focus ring: `#6BA898`
- [ ] No text uses Sage `#457468` as body color
- [ ] Dark mode logo uses `#A8C5BC` — never Sage on dark
- [ ] Sepia interactive elements use Clay `#8B5E3C` — not Gold or Amber
- [ ] All icon-only buttons have a visible or accessible label
- [ ] Arabic text minimum 24px
- [ ] Every empty state has a clear next action

---

## VERSION NOTES

| Version | Date | Change |
|---|---|---|
| v1.0 | 2026-04-12 | Initial Figma Make prompt |
| v2.0 | 2026-04-18 | Full rewrite — locked to BRAND_GUIDE_v2.md v2.1. Corrected: `--qs-ink` hex, `--qs-moonlight` hex, dark mode mark rule, Sage body text prohibition, Amber/Sepia split, all theme backgrounds, wordmark font lock, full RTL rules, empty state library, motion token values, accessibility checklist. |

---

*Locked to: BRAND_GUIDE_v2.md v2.1 | 2026-04-18 | imcoul/wasil*
```