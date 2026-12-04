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
