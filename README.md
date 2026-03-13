# Lumière — Photo Gallery

A photo gallery built with **React + Vite + Tailwind CSS** for the Celebrare Frontend Intern Pre-Screening Assignment.

## Features

- **30 photos** fetched from the Picsum Photos API on load
- **Responsive grid** — 4 cols (desktop) / 2 cols (tablet) / 1 col (mobile)
- **Real-time search** by author name (no extra API calls)
- **Favourites** toggled via heart icon, managed with `useReducer`, persisted in `localStorage`
- `useFetchPhotos` custom hook for all data-fetching logic
- `useCallback` on event handlers, `useMemo` on the filtered list
- Loading spinner and error state with retry button

## Project Structure

```
src/
├── hooks/
│   └── useFetchPhotos.js       ← custom hook: photos, loading, error
├── reducers/
│   └── favouritesReducer.js    ← useReducer state + localStorage sync
├── components/
│   ├── Gallery.jsx             ← main orchestrator component
│   ├── PhotoCard.jsx           ← single photo card with heart toggle
│   ├── SearchBar.jsx           ← controlled search input
│   ├── LoadingSpinner.jsx      ← loading state UI
│   └── ErrorMessage.jsx        ← error state UI
├── App.jsx                     ← root: header + Gallery
├── main.jsx                    ← React DOM entry point
└── index.css                   ← Tailwind directives + global styles
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Key Technical Decisions

### `useReducer` for Favourites
Favourites management is action-based — `TOGGLE_FAVOURITE` clearly expresses the intent, and the reducer centralises all logic (including localStorage persistence). `useState` would scatter this logic.

### `useCallback` on handlers
`handleSearchChange` and `handleToggleFavourite` are passed as props to child components. Without `useCallback` they'd be recreated every render, causing unnecessary re-renders of `SearchBar` and `PhotoCard`.

### `useMemo` on filtered list
The filter only re-runs when `photos` or `searchQuery` changes — not when unrelated state like favourites changes. This keeps the gallery snappy as the dataset grows.

### Custom hook `useFetchPhotos`
Separates all data-fetching concerns (loading state, error handling, cleanup on unmount) from the UI layer. `Gallery` just calls `useFetchPhotos()` and gets back `{ photos, loading, error }`.
