# Advice Generator

A responsive app that shows a random piece of advice from the [Advice Slip API](https://api.adviceslip.com/). Click the dice button to roll for a new one.

<div align="center">
  <a href="https://tanstack.com/start/latest">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=dark">
      <img alt="badge" src="https://shieldcn.dev/badge/Tanstack%20Start.svg?theme=green&amp;logo=tanstack&amp;mode=light">
    </picture>
  </a>
  <a href="https://react.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react">
      <img alt="React" src="https://shieldcn.dev/badge/React.svg?variant=branded&amp;brand=react&amp;mode=light">
    </picture>
  </a>
  <a href="https://www.typescriptlang.org/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=dark">
      <img alt="TypeScript" src="https://shieldcn.dev/badge/TypeScript.svg?brand=typescript&amp;mode=light">
    </picture>
  </a>
  <a href="https://tailwindcss.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=dark">
      <img alt="Tailwind CSS" src="https://shieldcn.dev/badge/Tailwind%20CSS.svg?brand=tailwindcss&amp;mode=light">
    </picture>
  </a>
</div>

![Advice Generator showing advice #169: "Do something selfless." on a dark card with a green dice button](./public/screenshot.png)

<details>
<summary>Table of Contents</summary>

- [What This Does](#what-this-does)
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Setup](#setup)
  - [Scripts](#scripts)
- [How It Works](#how-it-works)
- [Author](#author)
- [Acknowledgements](#acknowledgements)

</details>

## What This Does

The app displays a random advice slip, including its number and quote, inside a card that adapts from mobile to desktop layouts. A dice button at the bottom of the card requests a fresh piece of advice on demand.

## Demo

- **Live site:** <https://advice-generator.forceclose.workers.dev/>

## Features

- Responsive layout that follows the mobile and desktop designs
- Fetches a new random advice slip when the dice button is clicked
- Loading skeleton on the initial fetch
- Keeps the current advice visible at reduced opacity while fetching the next slip, with a spinner replacing the dice icon and the button disabled until it finishes
- Error state with a retry button when the API request fails
- Hover and active states for interactive elements
- Accessible labels, visible keyboard focus styles, and a screen-reader-only page heading
- Fluid typography and spacing with CSS `clamp()`

## Tech Stack

| Layer      | Tech                                                                           |
| ---------- | ------------------------------------------------------------------------------ |
| Framework  | TanStack Start + React 19 (TanStack Router file-based routing, TanStack Query) |
| Styling    | Tailwind CSS v4 (CSS-first `@theme` tokens, logical properties, fluid sizing)  |
| Font       | Manrope Variable via Fontsource                                                |
| Icons      | Lucide React + custom inline SVG dice icon                                     |
| Validation | Zod v4 (API response validation)                                               |
| Tooling    | Vite 8, TypeScript 7, Biome, pnpm 12.5.1                                       |
| Hosting    | Cloudflare Workers (Cloudflare Vite plugin + `cf` CLI)                         |

## Getting Started

### Prerequisites

- **Node.js 22.12+** (minimum required by TanStack Start)
- **pnpm 12.5.1** (pinned via `packageManager` in `package.json`)

### Setup

1. Clone the repository

   ```bash
   git clone https://github.com/forceclosee/advice-generator.git
   ```

2. Go to the project directory

   ```bash
   cd advice-generator
   ```

3. Install dependencies

   ```bash
   pnpm install
   ```

4. Start the dev server

   ```bash
   pnpm dev
   ```

   Then open <http://localhost:3000>.

### Scripts

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `pnpm dev`             | Start the Vite dev server on port 3000                              |
| `pnpm build`           | Build the production bundle                                         |
| `pnpm preview`         | Preview the production build locally                                |
| `pnpm deploy`          | Build and deploy to Cloudflare Workers with the `cf` CLI            |
| `pnpm lint`            | Run the Biome linter                                                |
| `pnpm check`           | Run Biome checks (lint + format)                                    |
| `pnpm fix`             | Apply Biome lint fixes and formatting                               |
| `pnpm generate-routes` | Alias of `pnpm build` (regenerates the route tree via `vite build`) |

## How It Works

The home route starts loading an advice slip through TanStack Query. The `adviceQueryOptions()` query calls the `getAdvice` server function, which fetches `https://api.adviceslip.com/advice` on the server and validates the response with Zod before returning it.

`AdviceCard` reads the result with `useSuspenseQuery`:

- While the first request is pending, a `<Suspense>` boundary renders `AdviceSkeleton`.
- If the request fails, an error boundary paired with `QueryErrorResetBoundary` shows a retry button.
- Clicking the dice button calls `refetch()` and disables the button while the new slip loads. The current advice stays on screen at reduced opacity with a spinner in place of the dice icon. The query disables refetching on mount and window focus and sets `staleTime: Infinity`, so a new slip is fetched only when the button is pressed.

## Author

- GitHub - [Force Close](https://github.com/forceclosee)
- Frontend Mentor - [@forceclosee](https://www.frontendmentor.io/profile/forceclosee)
- X - [@forceclosee](https://x.com/forceclosee)

## Acknowledgements

- Challenge brief and designs: [Advice generator app challenge](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db) (original brief kept in [`.docs/README.md`](./.docs/README.md))
- [Advice Slip API](https://api.adviceslip.com/) for the advice data
- [Fluid Typography calculator](https://royalfig.github.io/fluid-typography-calculator/)

---

_Last reviewed: December 30, 2026_
