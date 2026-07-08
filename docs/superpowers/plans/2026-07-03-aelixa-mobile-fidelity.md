# Aelixa Mobile Fidelity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the localized homepage visually and behaviorally match the Aelixa mobile reference at 375–430 px.

**Architecture:** Preserve the server-rendered Webflow section fragments and source assets. Add a final responsive stylesheet for verified deltas and, only if the exported runtime fails, a focused client component for mobile navigation state.

**Tech Stack:** Next.js App Router, React, Webflow-exported HTML/CSS/assets, Node test runner, in-app browser.

---

### Task 1: Mobile regression contract

**Files:**
- Create: `tests/mobile.test.mjs`
- Modify: `app/layout.jsx`

- [ ] **Step 1: Write the failing test**

Assert that the layout loads a final `/mobile-overrides.css` stylesheet and renders a `MobileNavigation` controller, and that the stylesheet defines a narrow-screen media query plus a root overflow guard.

- [ ] **Step 2: Verify RED**

Run: `node --test tests/mobile.test.mjs`

Expected: FAIL because the stylesheet and controller do not exist yet.

- [ ] **Step 3: Capture the current local page**

Run the app and inspect 390 × 844. Record overflow, section dimensions, image crops, typography, and mobile-menu behavior before changing production code.

### Task 2: Minimal responsive correction

**Files:**
- Create: `public/mobile-overrides.css`
- Modify: `app/layout.jsx`

- [ ] **Step 1: Add the final stylesheet**

Load `/mobile-overrides.css` after the exported stylesheets. Include `overflow-x: clip` protection and only the selector-level corrections demonstrated by the browser comparison at `max-width: 767px` and `max-width: 479px`.

- [ ] **Step 2: Verify GREEN for the stylesheet contract**

Run: `node --test tests/mobile.test.mjs`

Expected: navigation assertion still fails until Task 3; stylesheet assertions pass.

### Task 3: Reliable mobile navigation

**Files:**
- Create: `components/MobileNavigation.jsx`
- Modify: `app/layout.jsx`

- [ ] **Step 1: Implement the smallest client controller**

Use one delegated click/keyboard listener to synchronize the hamburger `aria-expanded` state, the menu open classes, body scroll locking, Escape handling, and closing after a menu-link selection. Do not modify desktop navigation.

- [ ] **Step 2: Verify GREEN**

Run: `node --test tests/mobile.test.mjs`

Expected: PASS.

### Task 4: Visual and build verification

**Files:**
- Create: `design-qa.md`

- [ ] **Step 1: Run automated checks**

Run: `node --test tests/*.test.mjs`

Run: `npm run build`

Expected: both commands exit 0.

- [ ] **Step 2: Compare equal states**

Capture reference and local at 390 × 844 with the menu closed, then capture both with the menu open. Compare layout, typography, color, asset crop, copy, and interactivity.

- [ ] **Step 3: Fix blocking drift and document QA**

Apply any remaining P0/P1/P2 corrections, repeat the captures, and save `design-qa.md` with `final result: passed` only when no actionable P0/P1/P2 mismatch remains.
