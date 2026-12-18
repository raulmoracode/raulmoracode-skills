# Accessibility testing matrix

How to verify the patterns in `references/pattern-checklist.md`. Read this when
planning or recording accessibility checks for a change. Automated tools are a floor:
run them, record what they cover, and pair them with keyboard and assistive-technology
checks for the behaviors automation cannot judge.

## Test layers

| Layer | What it catches | What it misses | When required |
| --- | --- | --- | --- |
| Static/template lint | Some ARIA misuse, missing alt/labels in templates | Runtime state, focus order, contrast over media | Every UI change |
| Automated browser audit (axe, Lighthouse accessibility, project tool) | Missing names, roles, labels, contrast issues, duplicate ids, landmark issues | Keyboard traps, focus return, announcement quality, custom widget behavior | Every UI change when tooling exists |
| Unit/component tests (Testing Library role queries, user-event) | Accessible name/role regression, error association, keyboard handlers at component level | Real browser focus behavior, browser/AT quirks | Components with keyboard/state behavior |
| Keyboard-only pass | Tab order, focus visibility, traps, Escape/Enter/Space, focus restore | Screen-reader speech, ARIA semantics in the accessibility tree | Every changed interactive flow |
| Accessibility tree inspection (browser DevTools) | Wrong/duplicate names, roles, missing states, hidden focusable content | Actual screen-reader navigation behavior | New/changed custom controls |
| Screen-reader spot check (VoiceOver/NVDA/TalkBack/JAWS as available) | Announcement, live region behavior, form error navigation, label accuracy | Visual layout, pointer interactions | Overlays, comboboxes, live updates, forms |
| Zoom/reflow and forced-colors | Clipping, horizontal scroll, color reliance | Semantics | Page layout changes |
| Reduced-motion setting | Unwanted animation | Static contrast | Any motion/transition change |

## Checks by pattern

| Pattern | Automated | Keyboard | Assistive tech / manual |
| --- | --- | --- | --- |
| Button/link | role, accessible name | Tab/Enter/Space on buttons; Enter on links; visible focus | Name announces the visible action |
| Form field | label association, describedby, error text | Tab through fields, submit error focus | Required state, error association and instructions are announced |
| Dialog | role, aria-modal, accessible name | Open focus, trap, Escape, close returns focus | Dialog title and initial focus are announced; background ignored |
| Menu button | aria-haspopup/expanded, menu roles | Arrow keys, Home/End, Enter, Escape returns focus | Expanded/collapsed and option counts announced |
| Tabs | tablist/tab/tabpanel, selected state | Arrows move, Tab enters panel | Tab position/count and panel label announced |
| Combobox | combobox/option roles, aria-expanded | Type, arrows, Enter, Escape | Option count, active option, selection announced without focus theft |
| Accordion/disclosure | button name, aria-expanded/controls | Enter/Space toggle, Tab to next trigger | Expanded state and control relationship announced |
| Live status/error | status/alert role present | No focus steal | Announcement occurs once and is not cut off |
| Data table | table/th/caption, aria-sort | Header buttons, grid keys if role=grid | Header relationships and sort direction announced |
| Images/media | alt text, captions track | Video controls keyboard reachable | Alt meaning; captions/transcript usable |
| Motion | prefers-reduced-motion honored | Pause control reachable | No unexpected motion; pause works |

## Verification protocol

1. **Before coding** list the changed surfaces and select the layers that apply.
2. **Automated**: run the project's configured linter and audit tool (for example
   `npm run lint`, `npx axe` only if the project uses it) and record the real output.
3. **Component tests**: for new controls, assert roles, accessible names and error
   associations through role queries; use keyboard events for interaction contracts.
4. **Keyboard-only**: start at the top or relevant landmark, use only Tab/Shift+Tab,
   Arrow keys, Enter, Space and Escape; record each failure with the control and step.
5. **Accessibility tree**: inspect the changed nodes for correct role, name, state,
   value and relationships; check nothing focusable sits inside `aria-hidden`.
6. **Screen reader** (when available): complete the changed flow; record the
   application and version, what was announced and anything confusing. If unavailable,
   state `not run` and why.
7. **Reflow/zoom and forced colors** where layout or color is touched.
8. **Record** each layer as `passed`, `failed` (with details) or `not run` (with reason).

## Recording template

```text
Accessibility check — <change>
Automated lint/audit: <tool + command> — <result>
Component tests: <command> — <passed/failed/not run>
Keyboard pass: <surfaces> — <result; issues found>
Accessibility tree: <manual> — <result>
Screen reader: <app/version or "not available"> — <result>
Reflow/zoom/forced colors: <checked / not applicable>
Remaining gaps: <issues with user impact>
```

## Common automation limits

Automated scans cannot prove keyboard operability, focus return, correct announcement
order, whether a live region fires at the right moment, or whether an accessible name
matches the visible label. Never report a passing audit as proof the interface is
accessible; report which layers ran and which remained manual.
