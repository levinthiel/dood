# Dood

Mobile-first mood tracker (mood + doodle). Draw one sketch a day for 365 days.

## Stack

- Next.js (App Router)
- TypeScript
- styled-components (no CSS frameworks)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- 365-day grid (14 columns), starting from your first sketch date
- Theme toggle (light dirty-white / dark slate) with localStorage
- Touch + mouse drawing canvas with undo and optional notes
- Sketch detail view with PNG download
- Reset all sketches (with confirmation)

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home grid |
| `/create` | Drawing canvas (via + button) |
| `/sketch/[date]` | Sketch detail |
