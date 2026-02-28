# Smarty Website – UI/UX & Web Development Analysis

Expert review of your one-page bachata site with actionable improvements.

---

## ✅ What’s Working Well

- **Design system** – Consistent glassmorphism, jade/persimmon palette, and typography (Syne + Sacramento).
- **Motion** – Framer Motion used thoughtfully; `prefers-reduced-motion` is respected.
- **Responsive layout** – Breakpoints (sm/md/lg) and touch targets (e.g. 44px) considered.
- **Form UX** – Zod + react-hook-form validation, clear labels, success state.
- **Performance** – Next.js Image, font optimization, scroll progress throttled.
- **Semantic structure** – Sections with IDs for anchor nav, single h1 in Hero.

---

## 🎯 High-Impact Improvements

### 1. Accessibility (A11y)

| Issue | Recommendation |
|-------|-----------------|
| **Skip link** | Add “Skip to main content” so keyboard users can bypass the nav. |
| **Focus visibility** | Ensure all interactive elements have a visible focus ring (e.g. `focus-visible:ring-2 focus-visible:ring-jade-400`). |
| **Modal (Portfolio)** | Trap focus inside when open and close on Escape; set `aria-modal="true"` and `role="dialog"`. |
| **Scroll progress** | Add `role="progressbar"` and `aria-valuenow` / `aria-valuemin` / `aria-valuemax` (or treat as decorative and hide from screen readers). |
| **Form errors** | Connect error messages with `aria-describedby` on inputs so screen readers announce them. |

### 2. Content & Trust

| Issue | Recommendation |
|-------|-----------------|
| **Contact info** | Replace placeholder email/phone (`contact@smarty.com`, +1 555…) with real details or a clear “Contact form only” message. |
| **Social links** | Point Instagram, YouTube, Facebook to real profiles; remove or hide if not ready. |
| **Portfolio** | Add real video URLs and thumbnails; replace or remove Unsplash placeholders. |
| **Testimonials** | Use real names/photos (with permission) or “Anonymous – Workshop, Madrid”; avoid generic placeholders. |
| **Legal** | Add real Privacy Policy and Terms pages or remove the links until they exist. |

### 3. UX Refinements

| Area | Suggestion |
|------|------------|
| **Hero CTA** | “Get Started” is clear; consider a short subtext like “Book a lesson or workshop” under the button. |
| **Mobile nav** | 7 items is a lot; consider grouping (e.g. “Teaching” → Services + Festivals) or a “More” submenu. |
| **Contact form** | On submit error, show an inline message (e.g. “Something went wrong. Please try again or email directly.”). |
| **Festivals** | Add “Add to calendar” or external event links where possible. |
| **About photo** | Optional: subtle caption or credit under the image. |

### 4. SEO & Meta

| Item | Action |
|------|--------|
| **Canonical** | Set `metadataBase` and canonical URL in layout to avoid duplicate content. |
| **Structured data** | Add JSON-LD for `Person` (and optionally `DanceGroup` / events) for rich results. |
| **OG image** | Add `openGraph.images` with a strong photo (e.g. your About image) for social sharing. |

### 5. Technical / Performance

| Item | Suggestion |
|------|------------|
| **Contact form** | Connect to a backend or service (e.g. Formspree, Resend, Vercel serverless) so submissions are stored or emailed. |
| **Portfolio images** | If you keep external thumbnails, keep `remotePatterns`; prefer hosting in `/public` for full control and caching. |
| **Hero animation** | Consider reducing number of floating orbs on mobile (e.g. hide the second orb) to help low-end devices. |

### 6. Visual Hierarchy & Copy

- **Headlines** – Section titles are clear; gradient accent on one word works well.
- **About** – Short, personal intro; “My Journey” block is good. Optional: one sentence on where you’re based (city/country) for “Available Worldwide”.
- **Services** – Six services is a lot; consider 3–4 main ones with “and more” or a second row for the rest.

---

## 📋 Priority Checklist

**Do first**

1. [x] Add skip-to-content link and visible focus styles.
2. [ ] Replace contact placeholders with real info or a single “Contact form only” line.
3. [x] Wire contact form to an endpoint or form service (Formspree via NEXT_PUBLIC_FORMSPREE_FORM_ID).
4. [x] Add real social links or remove/hide the icons (set href in lib/site-config.ts; empty = hidden).

**Do soon**

5. [ ] Portfolio: real videos and thumbnails (or a “Coming soon” state).
6. [x] Modal: focus trap + Escape to close + aria-modal / role="dialog".
7. [x] Form: show error message on submit failure; add aria-describedby for errors.
8. [x] SEO: canonical (metadataBase), OG image, JSON-LD Person.

**Nice to have**

9. [ ] “Add to calendar” or event links in Festivals.
10. [ ] Slightly fewer nav items on mobile (group or collapse) – optional.
11. [ ] One short line under Hero CTA (“Book a lesson or workshop”).

---

## Summary

The site has a strong base: clear structure, consistent design, and good use of motion and responsiveness. The main gaps are **accessibility** (skip link, focus, modal, form errors), **content** (real contact/social/portfolio/testimonials), and **form backend**. Addressing the “Do first” items will make the site more usable, trustworthy, and ready for real traffic.
