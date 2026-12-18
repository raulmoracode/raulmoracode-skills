# UI state matrix

Enumerate the states each interactive surface can be in and what the user sees and can
do in each. Read this under `frontend-engineering` when implementing or reviewing a
component, form, list or flow. Happy-path screenshots hide most production bugs.

## State dimensions

| Dimension | States to cover |
| --- | --- |
| Data/request | initial idle, loading, refreshing (stale content visible), success with data, empty collection, partial data, error |
| User input | pristine, dirty, focused, invalid, submitting, submitted success, disabled |
| Permissions/auth | anonymous, authenticated, forbidden, expired session, role-limited view |
| Connectivity | online, offline, flaky/slow, retrying after failure |
| Entity lifecycle | not found/deleted, archived/read-only, suspended, conflict/out-of-date |
| UI controls | collapsed/expanded, selected, indeterminate/partial, open/closed, hovered/focused/active |
| Async background | stale data while refetching, optimistic update pending, rollback on failure |

## Matrix template

| Surface / transition | Default | Loading | Empty | Error | Partial / stale | Disabled / permission | Other |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Orders list | first page | skeleton / spinner | "No orders yet" + create CTA | inline error + retry | "Showing cached" notice | hidden actions / read-only | pagination end |
| Checkout form | fields enabled | submitting (button busy, fields locked or cancelable) | n/a | field errors + summary focus | saved draft restored | guest vs logged-in | payment failure retry |
| Detail page | record shown | skeleton | n/a | not found (404) vs load error (retry) | background refresh | forbidden (403) | deleted/archived banner |

Fill with the actual component/route you are changing; fewer rows is fine if truly not
applicable, but do not leave unknown.

## Rules per state

- **Loading:** reserve layout (no jump), expose busy state to assistive tech, avoid
  showing controls that operate on missing data.
- **Empty:** distinguish "no data yet" from "no results for filter"; give next action
  when the user can create or clear filters.
- **Error:** say what failed in user terms, offer retry when safe, keep user input
  untouched, log correlation id not stack.
- **Partial/stale:** indicate data may be outdated and when refresh fails, keep last
  good data visible with clear status rather than blank screen.
- **Disabled/permission:** hide vs disable depends on whether user should know action
  exists; explain why when disabled; enforce authorization server-side.
- **Submission:** prevent double submit, show progress, preserve form state on
  validation/network error, map server field errors to fields and announce summary.
- **Optimistic UI:** define rollback on failure; do not leave optimistic state looking
  persisted after an error.

## Verification checklist

- [ ] Every state above that the surface can reach is implemented and visually/verbally
      distinct (not only color).
- [ ] Transitions covered: loading→error→retry success; empty→create→populated; submit
      double-click; refresh failure retains data; permission error route.
- [ ] Focus and announcements on state changes (`accessibility-engineering`).
- [ ] Tests cover state transitions at component/integration level, not only one render.
- [ ] Network failures simulated (HTTP error, timeout, malformed payload) rather than
      only mocked success.
