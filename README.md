# Scotland Rugby Squad Selector

Scotland Rugby Squad Selector is an independent fan project for building a Scotland men's rugby union depth chart. Use it to compare options across all 15 positions, grade players using your own assessments, and rank players within each position and grade.

## Development status

The project is a frontend preview. Each chart starts empty and lives in memory until the page is refreshed. The bundled catalogue contains fictional player and club records for trying the interface. A curated catalogue of Scottish-qualified players is planned for the initial beta.

## What works today

- Browse all 15 positions and compare up to three at once using individual selections or position-group presets.
- Search the player pool by name, club, or primary position name or number. Show all players or only unassigned players.
- Assign a player to any position and one of five grades. Move or remove placements and use arrow buttons to reorder players within a grade.
- See assignment totals and grade counts update as the chart changes.
- Use a responsive layout with a skip link, labelled controls, and screen-reader status updates.

## Technology stack

The frontend uses React, TypeScript, Vite, and Tailwind CSS. Vitest runs unit tests and ESLint checks the code. Player data is bundled as JSON and validated when loaded.

## Run locally

Use Node.js 24 and npm. From the repository root, install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. In Windows PowerShell, use `npm.cmd` in place of `npm` if the execution policy blocks `npm.ps1`.

## Testing and build

```sh
npm test
npm run lint
npm run build
```

The unit tests cover position definitions, sample catalogue integrity, and depth-chart behaviour such as placement, ordering, removal, and grade counts. Use `npm run test:watch` during development. After a successful build, run `npm run preview` to inspect the production output locally.

## Planned features

The initial beta will add drag-and-drop ranking, browser-local saving, expanded filters, and a curated player catalogue. The membership stage will add accounts, an administrator-managed catalogue, new-player notifications, and community ranking statistics. Later work includes 2027 Rugby World Cup and matchday squad selection, alternative positional ratings, and community participation.

- [Roadmap](docs/ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
