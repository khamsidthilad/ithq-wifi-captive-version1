# Megamall

Frontend web application. Built with Next.js App Router, TypeScript, Tailwind CSS, Redux Toolkit, and shadcn/ui — following the same conventions as the team's other frontend projects.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Redux Toolkit + RTK Query
- shadcn/ui

## Project Structure

```
src/
  app/         # routes (App Router)
  components/
    ui/        # shadcn/ui primitives
    providers/ # client-side providers (Redux store, etc.)
  config/      # env-derived config (API base URL, etc.)
  hooks/       # shared React hooks
  lib/         # utilities (cn, etc.)
  redux/       # store.ts, hooks.ts
  services/    # RTK Query API slices
  types/       # shared TypeScript types
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding shadcn/ui components

```bash
npx shadcn@latest add <component> -y
```

## Scripts

- `npm run dev` — start dev server
- `npm run lint` / `npm run lint:fix` — lint
- `npm run build` — production build (runs lint first)
- `npm run start` — start production server
