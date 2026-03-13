import { useState, useEffect } from 'react'

/**
 * useFetchPhotos
 * Fetches 30 photos from the Picsum Photos API on mount.
 * Returns: { photos, loading, error }
 *
 * - photos: array of photo objects from the API
 * - loading: boolean, true while the request is in-flight
 * - error: string message if the fetch failed, otherwise null
 */
export function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false // prevent state update if component unmounts

    const fetchPhotos = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('https://picsum.photos/v2/list?limit=30')

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()

        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    // Cleanup: if the component unmounts before fetch completes,
    // we mark as cancelled to avoid calling setState on an unmounted component.
    return () => {
      cancelled = true
    }
  }, []) // empty dep array → runs once on mount

  return { photos, loading, error }
}
