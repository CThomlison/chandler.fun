# 0002: Draw the timeline nav over the hidden original trail

Date: 2026-12-29
Status: Accepted

## Context

The top nav was redesigned as a timeline (`#ng`): icons, dates above, soft labels, and Max sliding between stops. The scroll engine in `index.html` is tied to the original nav (`#nav`). It measures the trail's stop positions and the nav's bottom edge for layout, toggles `.on`/`.done` on its links, and moves between stops through click handlers bound to `[data-go]` links at load.

## Decision

Keep `#nav` in the page with `visibility: hidden`, so it still lays out and its clicks still work, but is not shown, focusable or read by screen readers. `#ng` reads the current stop from `#nav`'s `.on` link each frame and moves by calling `.click()` on the matching hidden link.

## Consequences

- The scroll engine and the layout that depends on `#nav` are unchanged.
- The two navs must keep the same six stops in the same order.
- Removing `#nav` later means moving the engine's measurements and stop changes onto `#ng` first.
