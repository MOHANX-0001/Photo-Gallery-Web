/**
 * favouritesReducer
 *
 * Manages the favourites list. State shape: { favourites: string[] }
 * where each string is a photo ID.
 *
 * Actions:
 *   { type: 'TOGGLE_FAVOURITE', payload: { id: string } }
 *     — Adds the id if not present; removes it if already in the list.
 *
 * After every state change we persist to localStorage so favourites
 * survive page refreshes.
 */

const STORAGE_KEY = 'lumiere_favourites'

/**
 * Load persisted favourites from localStorage.
 * Returns a safe default (empty array) if nothing is stored or parsing fails.
 */
function loadFavourites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const initialFavouritesState = {
  favourites: loadFavourites(),
}

export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const { id } = action.payload
      const alreadyFavourited = state.favourites.includes(id)

      const updatedFavourites = alreadyFavourited
        ? state.favourites.filter((fId) => fId !== id)   // remove
        : [...state.favourites, id]                        // add

      // Persist to localStorage on every toggle
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedFavourites))

      return { ...state, favourites: updatedFavourites }
    }

    default:
      return state
  }
}
