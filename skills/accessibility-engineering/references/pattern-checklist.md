# Accessibility pattern checklist

Component-level implementation checklist for `accessibility-engineering`. Read this
when implementing or reviewing a control; pair it with `references/testing-matrix.md`
for how to verify each pattern. Start from native elements and only then add ARIA.

## Global structure

- [ ] Landmarks exist (`header`, `nav`, `main`, `footer` or their ARIA roles) and one
      main content region is present.
- [ ] Heading hierarchy is logical and not chosen for visual size alone; one `h1` per
      page or clearly scoped headings.
- [ ] A skip link appears first in keyboard order and targets the main content.
- [ ] `lang` is set on the document and updated for language switches.
- [ ] Page `title` changes for route-level transitions and identifies the view.
- [ ] Zoom and reflow at 320 CSS px width do not clip content or require horizontal
      scrolling (except data tables).
- [ ] Visible text contrast and UI component contrast meet WCAG AA; focus indicators
      stay visible against adjacent colors.
- [ ] No content relies on color alone (errors, status, required fields, links in text).

## Forms and inputs

- [ ] Every input has a persistent visible `<label>` associated with `for`/`id`; a
      placeholder is never the only label.
- [ ] Required and optional states are stated in text, not color or asterisk alone.
- [ ] Help text is linked with `aria-describedby`; errors are linked and announced.
- [ ] Errors identify the field, say what is wrong and how to fix it; focus moves to
      the error summary or first invalid field on submit.
- [ ] Grouped controls use `fieldset`/`legend` or an equivalent labelled group.
- [ ] Inputs use correct `type`, `autocomplete`, and `inputmode`; validation errors do
      not rely on a toast that disappears.
- [ ] Disabled vs read-only state is clear; disabled controls that block submission
      have a reason announced nearby.

## Actions: buttons and links

- [ ] Actions that change state or submit use `<button type="button|submit">`; navigation
      uses `<a href>`.
- [ ] Every control has an accessible name; icon-only buttons include visually hidden
      text or `aria-label` matching the action.
- [ ] No clickable `div`/`span` without role, `tabindex="0"` and Enter/Space handling.
- [ ] Hover-only actions remain reachable and visible on focus and touch.
- [ ] Loading buttons keep their accessible name, expose busy/disabled state, and do
      not remove focus unexpectedly.

## Overlays: dialogs and popovers

- [ ] Use native `<dialog>` or role `dialog` with `aria-modal="true"` and an accessible
      name via `aria-labelledby`.
- [ ] Opening moves focus into the dialog to a sensible first element; Tab/Shift+Tab
      stay inside while open.
- [ ] Escape closes; a visible close button has an accessible name.
- [ ] Closing returns focus to the element that opened the dialog.
- [ ] Background content is inert or hidden from assistive tech; `aria-hidden` content
      is not focusable.
- [ ] Popover/menu triggers expose `aria-expanded` and `aria-controls`; popovers are
      reachable and dismissible by keyboard.

## Menus, tabs, comboboxes, accordions

- [ ] **Menu button**: trigger has `aria-haspopup="menu"`, `aria-expanded`; menu uses
      role `menu`/`menuitem`, Arrow keys move, Home/End jump, Enter/Space activate,
      Escape closes and returns focus. Do not use the ARIA menu role for site navigation.
- [ ] **Tabs**: `role="tablist"`, `tab`, `tabpanel`; arrow keys move between tabs, Tab
      moves into panel; selected tab has `aria-selected="true"`; panel is labelled by
      its tab.
- [ ] **Combobox / autocomplete**: input has `role="combobox"`, `aria-expanded`,
      `aria-controls`; listbox options are `role="option"` with `aria-selected`;
      Arrow keys traverse, Enter selects, Escape closes; screen readers receive option
      count and active option; do not steal focus from the input while typing.
- [ ] **Disclosure/accordion**: trigger button has `aria-expanded` and
      `aria-controls`; content hidden properly (`hidden` or removed); repeated headers
      are buttons.
- [ ] **Data table/grid**: use `<table>` with `<th scope>` and `<caption>`; sortable
      headers are buttons with `aria-sort`; grid roles only when full keyboard grid
      navigation is implemented.

## Dynamic content and status

- [ ] Status messages use `role="status"` or `aria-live="polite"`; errors/urgent
      notices use `role="alert"` or `aria-live="assertive"` sparingly.
- [ ] Live regions exist in the DOM before the update (mount the container, then fill
      it); avoid replacing the whole live region node.
- [ ] Repeated counter updates are debounced or summarised, not announced per keystroke.
- [ ] Loading states expose `aria-busy="true"` or status text; skeleton UIs eventually
      announce completion.
- [ ] Filter/search results announce the updated count without moving focus unless the
      user action was navigation.

## Images, media and motion

- [ ] Informative images have meaningful `alt`; decorative images use `alt=""` or
      `aria-hidden="true"`; complex figures have longer descriptions.
- [ ] Icon-only SVGs are `aria-hidden` when decorative or have `<title>`/accessible
      name when meaningful.
- [ ] Video/audio has captions, transcripts and controls reachable by keyboard.
- [ ] Animation respects `prefers-reduced-motion`; auto-playing motion longer than
      five seconds can be paused.
- [ ] Target sizes are at least 24×24 CSS px (44×44 recommended for touch); spacing
      prevents accidental activation.

## Pattern selection quick table

| Intent | Use | Not |
| --- | --- | --- |
| Submit, save, toggle | `<button>` | clickable `<div>` |
| Navigate to URL | `<a href>` | button plus JS navigation |
| Choose one of many | `<select>` or radio group | custom div list without combobox keyboard |
| Enter a value | `<input>` with `<label>` | contenteditable div without role |
| Show extra content | `<details>` or disclosed region with button | hidden div toggled with CSS only |
| Modal task | `<dialog>` | appended div without focus trap |
| Status update | live status region | focus-stealing alert for minor info |
