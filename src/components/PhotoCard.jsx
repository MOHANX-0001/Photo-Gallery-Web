/**
 * PhotoCard
 * Renders a single photo with author name and a heart toggle button.
 *
 * Props:
 *   photo       - object from Picsum API { id, author, download_url, width, height }
 *   isFavourite - boolean, whether this photo is currently favourited
 *   onToggle    - function({ id }) called when the heart icon is clicked
 *   index       - number, used for staggered entry animation
 */
export default function PhotoCard({ photo, isFavourite, onToggle, index }) {
  // Use inline style for stagger delay — Tailwind's JIT scanner cannot
  // detect dynamically generated class names (e.g. `card-stagger-${n}`),
  // so they get purged from the CSS bundle. Inline styles are always safe.
  const animationStyle = {
    animation: 'slideUp 0.4s ease forwards',
    animationDelay: `${Math.min(index * 0.05, 0.4)}s`,
    opacity: 0, // initial; the keyframe brings it to 1
  }

  return (
    <article
      className="group relative overflow-hidden bg-[#1a1a1a] cursor-default"
      style={animationStyle}
    >
      {/* Photo */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={`https://picsum.photos/id/${photo.id}/600/450`}
          alt={`Photo by ${photo.author}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500" />

        {/* Favourite button — always visible on mobile, appears on hover on desktop */}
        <button
          onClick={() => onToggle({ id: photo.id })}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className="
            absolute top-3 right-3
            w-9 h-9 flex items-center justify-center
            transition-all duration-300
            sm:opacity-0 sm:group-hover:opacity-100
            opacity-100
          "
        >
          {isFavourite ? (
            /* Filled heart */
            <svg
              viewBox="0 0 24 24"
              fill="#c9a84c"
              className="w-6 h-6 drop-shadow-md"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
                C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
                c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            /* Outline heart */
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f5f0e8"
              strokeWidth={1.5}
              className="w-6 h-6 drop-shadow-md hover:stroke-[#c9a84c] transition-colors duration-200"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                  2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
                  C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
                  c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Card footer */}
      <div className="px-3 py-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[#f5f0e8] text-sm font-body font-medium truncate">
            {photo.author}
          </p>
          <p className="text-[#6b6560] text-xs font-light mt-0.5">
            #{photo.id} · {photo.width}×{photo.height}
          </p>
        </div>

        {isFavourite && (
          <span className="shrink-0 text-[10px] font-body font-medium text-[#c9a84c] border border-[#c9a84c]/40 px-2 py-0.5">
            Saved
          </span>
        )}
      </div>
    </article>
  )
}
