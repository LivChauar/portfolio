# Portfolio Version Control

## Version 1.0
**Date:** Current state
**Description:** Initial portfolio design with:
- Bungee Shade text (black) with reduced letter-spacing
- Blue Bungee text behind with increased letter-spacing
- Text: "LÍVIA", "MAKES ART", "& DESIGN"
- Yellow background (#FFF856)
- 92px top padding

**To restore:** Request "restore to Version 1.0"

## CubeV1
**Date:** Current state
**Description:** Portfolio with 6 animated 3D cubes:
- 6 white cubes with #FF562C borders
- Cube size: 120px × 120px
- Border width: 4px
- Cubes arranged horizontally
- Rotation animation around a single corner
- Hero-info text vertically centered with cubes
- Project gallery section with #FF562C background (no gradient)
- No grainy texture on gradient

**Key CSS Values:**
- `.a3d-cube`: width: 120px, height: 120px
- `.a3d-face`: width: 120px, height: 120px, border: 4px solid #FF562C
- `translateZ`: 60px (half of cube size)
- Animation: `cubeRotate` 4s infinite linear
- `.hero-bottom-section`: `align-items: center`

**To restore:** Request "restore to CubeV1"

## Version 2.0 - Complete Portfolio (January 2025)
**Date:** January 2025
**Description:** Complete portfolio website with hero section, project gallery, about section, and footer.

**Key Features:**
- Header: Fixed positioning, orange background (#FF562C), navigation (HOME, WORK, ABOUT) with active states
- Hero section: Bungee text, hero info (CURRENT/CONTACT), CTA button with animated arrow, blue background (#92DAFF)
- Project gallery: Yellow background (#FFF856), 3 project items, scroll animations, black border separator
- About section: Green background (#68E59C), two-column layout (ABOUT/HIGHLIGHTS), white boxes with borders
- Footer: Orange background (#FF562C), copyright and social links, 12px text

**Spacing:**
- Gallery padding-bottom: 24px
- About padding-bottom: 48px
- No white space between sections
- Project item gap: 24px
- Hero CTA margin-top: -3.75rem (desktop), 0 (mobile < 760px)

**Typography:**
- All paragraphs: 16px
- Footer text: 12px
- Font: Helvetica

**Colors:**
- Header/Footer: #FF562C (orange)
- Hero: #92DAFF (blue)
- Gallery: #FFF856 (yellow)
- About: #68E59C (green)
- Active buttons match section colors

**To restore:** Request "restore to Version 2.0"

## Color Version (Checkpoint)
**Date:** 2026-01-04
**Description:** Saved “color” checkpoint matching the current state before switching to a white-only theme.

**Saved files:** `checkpoints/color-version/` (contains `index.html`, `style.css`, `script.js`, `projects/driving-insights.html`, `VERSION_CONTROL.md`)

**To restore:** Request "restore to Color Version"

