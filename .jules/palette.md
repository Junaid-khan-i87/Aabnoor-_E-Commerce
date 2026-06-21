## 2026-06-03 - Prevent Double Submission & Add Accessibility to Login
**Learning:** Implementing disabled states paired with loading indicators prevents duplicate async requests, while adding proper ARIA labels and required attributes vastly improves screen reader experience on form submissions.
**Action:** Whenever adding interactive forms, ensure inputs include explicit ARIA labels and buttons reflect an explicit loading or disabled state to avoid duplicate actions.

## 2024-10-24 - Icon-Only Button Accessibility in Chip Bars
**Learning:** In dense UI elements like the "Active filters" chip bar in `ProductGrid.tsx`, small icon-only buttons (like an "x" to remove a filter) are often overlooked for accessibility. Without ARIA labels, screen readers announce them unhelpfully (e.g., "x" or "button").
**Action:** Always verify that every interactive element, especially icon-only utility buttons within larger components, has a descriptive `aria-label` explaining the exact action it performs.
## 2024-06-05 - Add visual loading state to Auth buttons
**Learning:** Adding visual loading spinners (like `Loader2` with `animate-spin`) next to "Please wait..." text provides clear, immediate feedback for asynchronous operations, preventing user confusion or multiple clicks.
**Action:** Always include both disabled state and a visual indicator (like a spinner) in addition to text changes when submitting forms or performing async actions.

## 2024-11-20 - Overlay Consistency and Accessibility
**Learning:** Overlays (like the Cart and Search overlays) typically provide body scroll locking and keyboard navigation (closing on `Escape` key) to prevent the user from losing context and to improve keyboard accessibility. Missing these in a newly-added or distinct overlay component (like `WishlistOverlay.tsx`) disrupts consistency and hurts accessibility. Also, all close buttons, even in overlays, need an explicit `aria-label` for screen reader clarity.
**Action:** Always ensure that all overlay or modal components share consistent UX behavior. They must include body scroll locking when active, keyboard shortcuts (like `Escape`) for closing, and explicit ARIA labels on their closing or icon-only actions.
