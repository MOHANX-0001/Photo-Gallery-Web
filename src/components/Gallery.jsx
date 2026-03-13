import { useState, useCallback, useMemo, useReducer } from 'react'
import { useFetchPhotos } from '../hooks/useFetchPhotos'
import { favouritesReducer, initialFavouritesState } from '../reducers/favouritesReducer'
import PhotoCard from './PhotoCard'
import SearchBar from './SearchBar'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'

/**
 * Gallery
 * The main component. Orchestrates data fetching, search filtering,
 * and favourites state.
 */
export default function Gallery() {
  // ── 1. Fetch photos via our custom hook ─────────────────────────────────
  const { photos, loading, error } = useFetchPhotos()

  // ── 2. Search state ──────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')

  // ── 3. Favourites state via useReducer ───────────────────────────────────
  // We use useReducer (not useState) because favourites management is an
  // action-based state machine: TOGGLE_FAVOURITE clearly expresses intent,
  // and the reducer centralises all the logic (including localStorage sync).
  const [favState, dispatch] = useReducer(favouritesReducer, initialFavouritesState)

  // ── 4. useCallback: memoize the search handler ───────────────────────────
  // Without useCallback this function is recreated every render, causing
  // SearchBar (and anything that depends on it) to re-render unnecessarily.
  // With useCallback it is only recreated when its dependencies change —
  // here it has none, so it's stable for the component's lifetime.
  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
  }, [])

  // ── 5. useCallback: memoize the toggle handler ───────────────────────────
  // Same reasoning — stable reference prevents unnecessary child re-renders.
  const handleToggleFavourite = useCallback(({ id }) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: { id } })
  }, [])

  // ── 6. useMemo: compute the filtered list ────────────────────────────────
  // Filtering 30 items is cheap today, but wrapping in useMemo means the
  // filter only re-runs when `photos` or `searchQuery` changes — not on
  // every render (e.g. when a favourite is toggled). This keeps the gallery
  // snappy even if the dataset grows.
  const filteredPhotos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return photos
    return photos.filter((p) => p.author.toLowerCase().includes(q))
  }, [photos, searchQuery])

  // ── Render states ────────────────────────────────────────────────────────
  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="animate-fade-in">
      {/* Search bar */}
      <div className="mb-10">
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          count={filteredPhotos.length}
        />
      </div>

      {/* Favourites count pill */}
      {favState.favourites.length > 0 && (
        <div className="mb-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#2a2a2a]" />
          <span className="text-xs font-body text-[#c9a84c] border border-[#c9a84c]/30 px-3 py-1">
            ♥ {favState.favourites.length} saved
          </span>
          <div className="h-px flex-1 bg-[#2a2a2a]" />
        </div>
      )}

      {/* Empty state */}
      {filteredPhotos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
          <p className="font-display italic text-[#6b6560] text-xl">
            No photos found
          </p>
          <p className="text-[#3d3d3d] text-sm font-light">
            Try a different author name
          </p>
        </div>
      )}

      {/* Responsive grid:
            mobile  → 1 column
            tablet  → 2 columns  (sm: breakpoint ≥ 640 px)
            desktop → 4 columns  (lg: breakpoint ≥ 1024 px)
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourite={favState.favourites.includes(photo.id)}
            onToggle={handleToggleFavourite}
            index={index}
          />
        ))}
      </div>
    </div>
  )
}
