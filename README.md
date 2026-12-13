# Book Explorer

A responsive React app for browsing Project Gutenberg books through the [Gutendex API](https://gutendex.com/).

## Run it

Needs a current Node.js LTS release.

```bash
npm install
npm run dev       # http://localhost:5173
npm test
npm run build && npm run preview
```

## Stack

React, Vite, Tailwind CSS, React Router (for query string state), Vitest.

## Features

- Server-side search, language, topic, sort and pagination
- All filters synced to the URL, so links can be shared and Back/Forward work
- Search debounced by 400 ms
- Skeleton on first load; previous results stay dimmed during later loads
- Error state with retry, empty state, and a message for out-of-range pages
- List layout on small screens, grid of up to five columns on large screens

## Design decisions

- **URL is the single source of truth.** There is no duplicate filter state.
  Invalid values in the URL fall back to defaults.
- **Defaults are omitted from the URL** (`sort=popular`, `page=1`), so the home page stays `/`.
  Links that include them still work.
- **Changing a filter resets to page 1.**
- **Race conditions:** outdated requests are cancelled with `AbortController`.
- **History:** search typing replaces the current entry; filter and page changes add one.
- **Caching:** a small in-memory cache makes revisiting a page instant.
- **No data library.** One `useBooks` hook covers this scope. In a larger app I would use TanStack Query.
