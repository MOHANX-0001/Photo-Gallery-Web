/**
 * SearchBar
 * Controlled input that emits search query changes via onChange.
 *
 * Props:
 *   value    - string, current search value (controlled)
 *   onChange - function, called with the new string value on every keystroke
 *   count    - number, how many photos are currently visible
 */
export default function SearchBar({ value, onChange, count }) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        {/* Search icon */}
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b6560] pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
          />
        </svg>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by author…"
          className="
            w-full bg-[#1a1a1a] border border-[#2a2a2a] text-[#f5f0e8]
            pl-11 pr-4 py-3 text-sm font-body font-light
            placeholder-[#3d3d3d] outline-none
            focus:border-[#c9a84c] transition-colors duration-300
            rounded-none
          "
        />

        {/* Live count badge */}
        {value && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#c9a84c] font-body">
            {count} result{count !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    </div>
  )
}
