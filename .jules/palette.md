## 2026-06-03 - Prevent Double Submission & Add Accessibility to Login
**Learning:** Implementing disabled states paired with loading indicators prevents duplicate async requests, while adding proper ARIA labels and required attributes vastly improves screen reader experience on form submissions.
**Action:** Whenever adding interactive forms, ensure inputs include explicit ARIA labels and buttons reflect an explicit loading or disabled state to avoid duplicate actions.

## 2024-10-24 - Icon-Only Button Accessibility in Chip Bars
**Learning:** In dense UI elements like the "Active filters" chip bar in `ProductGrid.tsx`, small icon-only buttons (like an "x" to remove a filter) are often overlooked for accessibility. Without ARIA labels, screen readers announce them unhelpfully (e.g., "x" or "button").
**Action:** Always verify that every interactive element, especially icon-only utility buttons within larger components, has a descriptive `aria-label` explaining the exact action it performs.
## 2024-06-05 - Add visual loading state to Auth buttons
**Learning:** Adding visual loading spinners (like `Loader2` with `animate-spin`) next to "Please wait..." text provides clear, immediate feedback for asynchronous operations, preventing user confusion or multiple clicks.
**Action:** Always include both disabled state and a visual indicator (like a spinner) in addition to text changes when submitting forms or performing async actions.

## 2024-11-20 - Custom Accordion/Disclosure Accessibility
**Learning:** Custom disclosure and accordion components (like `AccordionItem`) often miss critical screen reader and keyboard functionality when relying purely on custom `div` and `button` setups. Without explicit ARIA attributes, screen readers don't know the state of the accordion or what content it controls. Furthermore, custom buttons often lack clear `focus-visible` states, making keyboard navigation difficult.
**Action:** Always ensure custom accordion toggles include `aria-expanded` (matching the open state) and `aria-controls` (pointing to the ID of the content container). Additionally, add `focus-visible` styles (like `focus-visible:ring-2`) to the toggle button to ensure clear keyboard focus indicators. Add `aria-hidden="true"` to decorative icons (like carets/chevrons) to reduce screen reader noise.
