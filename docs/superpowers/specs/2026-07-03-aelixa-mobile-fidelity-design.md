# Aelixa Mobile Fidelity Design

## Goal

Match the existing localized Next.js homepage to the mobile behavior of `https://aelixa.webflow.io/` at 375–430 px without changing its desktop layout or Russian content.

## Approach

Keep the imported Webflow structure, assets, typography, and responsive rules as the visual source of truth. Add only a small final mobile override layer where the local render differs, plus a client-side navigation controller if the exported Webflow runtime does not reliably initialize inside Next.js.

## Required behavior

- No horizontal page overflow at 375, 390, or 430 px.
- Mobile sections stack, crop images, wrap headings, and preserve spacing like the Webflow reference.
- The hamburger opens and closes an accessible navigation panel; Escape and navigation-link selection close it.
- Desktop behavior and existing localized content remain unchanged.
- Existing source assets are reused; no replacement artwork is required.

## Verification

Run source tests and the production build, then compare reference and local screenshots at the same 390 × 844 viewport. Check the closed and open mobile-menu states and record the result in `design-qa.md`.
