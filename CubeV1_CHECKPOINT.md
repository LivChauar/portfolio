# CubeV1 Checkpoint

This document marks the CubeV1 checkpoint. When restoring to CubeV1, the code should match this exact state.

## Date Created
CubeV1 checkpoint created

## Description
Version with 6 animated 3D cubes (120px each, 4px borders, #FF562C color) arranged horizontally. Cubes have rotation animation around a single corner. Hero-info text is aligned to the center of the cubes.

## Key Features
- 6 white cubes with #FF562C borders
- Cube size: 120px × 120px
- Border width: 4px
- Cubes arranged horizontally
- Rotation animation around a single corner
- Hero-info text vertically centered with cubes
- Project gallery section with #FF562C background (no gradient)
- No grainy texture on gradient

## HTML Structure
- 6 `.a3d-cube` elements inside `.hero-cube-wrapper`
- Each cube contains: `.switcher` > `.s3d` > 6 `.a3d-face` elements (front, back, right, left, top, bottom)

## CSS Key Values
- `.a3d-cube`: width: 120px, height: 120px
- `.a3d-face`: width: 120px, height: 120px, border: 4px solid #FF562C
- `translateZ`: 60px (half of cube size)
- Animation: `cubeRotate` 4s infinite linear
- `.hero-bottom-section`: `align-items: center` (to center text with cubes)

## To Restore
When asked to restore to CubeV1, ensure:
1. 6 cubes total (not more, not less)
2. Cube dimensions: 120px × 120px
3. Border: 4px solid #FF562C
4. Animation: continuous rotation (not cycling through corners)
5. Cubes arranged horizontally
6. Hero-info text centered vertically with cubes

