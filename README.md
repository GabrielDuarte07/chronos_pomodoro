# Chronos — Pomodoro Timer

A small Pomodoro timer project built with a focus on simplicity and learning.

## Pomodoro Technique

The Pomodoro Technique is a time-management method that alternates focused work sessions with short breaks. A typical flow:

- 25 minutes of focused work (a "Pomodoro");
- 5 minutes short break;
- After 4 Pomodoros, a longer break (15–30 minutes).

The goal is to increase productivity while keeping the mind rested and avoiding fatigue.

## Technologies used

- React — component-based UI library;
- Vite — very fast bundler/development server;
- TypeScript — static typing for greater robustness and editor autocompletion;
- React-Toastify — to show toast notifications (e.g. end of session);
- Other dependencies: date-fns (date utilities), lucide-react (icons) and react-router when applicable.

## Basic structure

The project follows a simple SPA structure using Vite and TypeScript. Main source files are in `src/`.

## How to run

Prerequisites: Node.js (a version compatible with the project dependencies) and `pnpm` (recommended; the repo includes `pnpm-lock.yaml`). You can use npm or yarn, but the commands below use `pnpm`.

Install dependencies:

```bash
pnpm install
```

Run in development mode (local server):

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Serve the build locally (preview):

```bash
pnpm preview
```

Run linter:

```bash
pnpm lint
```

> Note: the scripts defined in `package.json` are:

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

## How to use the Pomodoro in this app

1. Adjust the Pomodoro and break durations as you prefer (if the app exposes controls in the UI);
2. Start the timer — when the time ends, a toast notification from `react-toastify` will appear;
3. Take a short break and repeat. After 4 cycles, take a longer break to rest.

## Customization and suggested extensions

- Persist sessions (localStorage) for a Pomodoro history;
- Sounds and volume controls for alerts;
- Statistics and productivity charts;
- Cross-device sync (requires a backend).

## Contributing

Contributions are welcome. Open an issue describing the suggestion or a PR with the changes.
