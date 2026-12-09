# Roadmap

The current preview supports manual placement, grade assignment, button-based ordering, an unassigned-only filter, and Phase 3 drag-and-drop. Players can be assigned, moved across positions and grades, reordered, and returned to the pool. Cancelled or invalid drops preserve the chart. Placements remain in memory only.

## Initial beta

- Completed: drag-and-drop player ranking while retaining keyboard-operable placement and ordering controls.
- Save depth charts in the browser so placements survive a refresh.
- Replace the fictional sample records with a curated catalogue of Scottish-qualified players.
- Add dedicated ranked and unranked filters alongside the full player list.
- Refine the responsive layout and test keyboard, touch, and screen-reader interactions.
- Deploy the frontend on Cloudflare and use beta feedback to refine the ranking and filtering workflow.

## Backend and membership

- Introduce Supabase and PostgreSQL for shared catalogue data and member depth charts.
- Integrate APIs for catalogue reads, chart saves, and authorised catalogue changes.
- Add authentication and member accounts so users can access saved charts across devices.
- Give administrators controls to maintain and publish catalogue entries.
- Notify members when new players are added to the published catalogue.
- Publish aggregate community ranking statistics.

## Future expansion

- Build a 33-player squad selector for the 2027 Rugby World Cup.
- Let users rate a player at alternative positions independently of their primary placement.
- Add a matchday 23 selector for a starting XV and eight replacements.
- Support community discussions and player suggestions.
