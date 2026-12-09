# Architecture

## Implemented frontend

The application is a single-page React and TypeScript frontend built by Vite. Tailwind CSS provides the responsive layout and styling. The frontend runs without a server, database, or account.

| Module | Responsibility |
| --- | --- |
| `src/main.tsx` and `src/App.tsx` | Mount React and render the depth-chart page. |
| `src/domain/rugby.ts` | Define the player type, 15 positions, five grades, and position-group presets. |
| `src/data/players.json` and `src/data/players.ts` | Bundle fictional player records and validate the catalogue on load, including unique IDs, valid positions, and the sample flag. |
| `src/features/depth-chart/` | Render the position overview, grade lanes, summaries, and placement controls. Hold ranking rules in a pure reducer and derive lane order and counts with selectors. |
| `src/features/player-pool/` | Render player identities, search, and the unassigned-only filter. |

`DepthChartPage` owns the chart through React's `useReducer`. A chart maps each player ID to one placement with a position, grade, and order within that position and grade. Catalogue positions are advisory, so a user may place a player at any position. Placement controls dispatch actions to assign, move, reorder, or remove players. The reducer keeps lane ordering consistent after those changes, and the page derives its summaries from the resulting placements.

Chart state lives in memory and resets on refresh. For the initial beta, the frontend is expected to add browser-local storage and retain the chart reducer as the source of ranking rules. Cloudflare deployment is planned for that stage.

### Phase 3 drag-and-drop

`src/features/depth-chart/drag-drop/` provides a dnd-kit core 6.3.1 workspace, draggable player wrappers, droppable lanes and a pool-return target. The package declares React/React DOM peer support from 16.8 onward, covering React 19. No sortable package is needed: `dropAction` translates destinations into the reducer's existing indexed `place` or `remove` actions. The reducer remains the only owner of placement and ordering rules.

Pool and ranked copies of a player use distinct draggable and droppable IDs. Ranked cards are insertion-before targets; lanes accept append drops, including empty lanes. The adapter calculates destination indices with the dragged player excluded. It rejects unknown players, invalid positions or grades, stale insertion targets, and self-targets. Pointer collision detection requires containment, prioritising card insertion over its enclosing lane; keyboard dragging uses rectangle intersection. No chart changes occur on start, hover or cancellation. Successful drops dispatch once, and existing selectors immediately derive counts and lane order.

Mouse and delayed touch sensors activate from the non-interactive card surface, including the visual handle. Card event handlers exclude controls and editable content before forwarding to dnd-kit. A 6 px mouse threshold and a 200 ms touch delay with 8 px tolerance prevent accidental drags; native touch scrolling remains enabled. Keyboard activation stays on the focusable handle, retaining its accessible attributes and focus restoration. A temporary grabbing cursor applies only during an active drag. A presentational overlay remains outside scrollable player lists. Target outlines and insertion indicators provide visual feedback; dnd-kit announcements and a final status message accompany preserved manual controls. Unit tests exercise the drop adapter together with the real reducer, including cancellation, invalid targets, moves, ordering, counts and pool removal. Browser-level pointer/touch and screen-reader verification remains a manual check.

## Proposed backend

The membership stage proposes Supabase for authentication and API access, with PostgreSQL for persistent data. The frontend would read the published player catalogue through the API and load or save each member's chart under their authenticated session.

### Data and APIs

- Store catalogue entries under stable player IDs with club, positional, eligibility, and publication information.
- Store member-owned charts separately from their placements. Enforce valid player references, positions and grades, and a unique player placement per chart. Apply related ordering changes in a transaction.
- Use the Supabase data API for reads and writes covered by database policies. Use database functions or server-side endpoints where an operation requires multiple coordinated writes or elevated privileges.
- Expose community statistics through an aggregate endpoint that omits member identifiers and individual charts. Generate new-player notifications from catalogue publication events.

### Authentication and database security

Supabase Auth would establish member identity. PostgreSQL row-level security policies would allow public reads of published catalogue entries and limit chart and placement access to their owners. Catalogue writes and publication would require an administrator role verified by the backend. Any credentials that bypass row-level security would stay in trusted server-side infrastructure.

### Administration

A protected administrator interface would support creating, editing, reviewing, publishing, and retiring catalogue entries. The backend would enforce these permissions independently of the interface. Retired entries could be hidden from new selections while retaining stable IDs for existing saved charts.

See the [roadmap](ROADMAP.md) for how these changes fit into the beta, membership, and future expansion stages.
