---
name: ux-review
description: Review built web pages or app screens for usability, mobile behaviour, forms, calls to action and accessibility basics, with ranked findings. Use in the harden phase or when the user asks for a UX review.
---

# UX review

## Method
1. Name the visitor and the one or two tasks they came to do (from `docs/product.md` or the client brief).
2. Run the app and **look at it**: use a browser tool if you have one (Playwright), at about 375px and 1280px wide.
   Without a browser, review the built HTML/CSS and say plainly that nothing was seen rendered.
3. Do each task start to finish, then try to break it: empty, long, wrong and slow.
4. If installed, also use `design:design-critique`, `design:accessibility-review`, `web-design-guidelines` or `ui-ux-pro-max`. They are optional.

## Check
- **First five seconds:** can a stranger say what this is, who it is for and what to do next?
- **Navigation:** current location is visible, labels are plain words, back works, no dead ends.
- **Calls to action:** one primary per screen, says what happens.
- **Phone:** no sideways scroll, touch targets about 44px, text readable without zoom, nothing important only on hover.
- **Forms:** visible labels, right input types, errors next to the field saying how to fix, input kept after an error, confirmation after submit.
- **States:** loading, empty, error and success all exist; destructive actions can be undone or confirmed.
- **Accessibility basics (WCAG 2.2 AA):** keyboard reaches everything with visible focus and no traps, contrast 4.5:1 for text, alt text,
  one `h1` and ordered headings, works at 200% zoom, respects reduced motion. This is a quick pass, not a certification.
- **Trust:** contact details and privacy page are findable.
- **Speed:** no layout jumps or oversized images. If Lighthouse can run here, run it on the key pages and report Core Web Vitals problems;
  if it cannot, list speed under *not checked*.

## Report
Ranked `blocker` / `major` / `minor`. Each: where (page, width), what the visitor experiences, the smallest fix. Then what was **not** checked.
Report only what you observed; taste alone is not a finding.
