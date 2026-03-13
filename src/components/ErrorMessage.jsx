/**
 * ErrorMessage
 * Displayed when the API fetch fails.
 *
 * Props:
 *   message - string, the error message to show
 */
export default function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4">
      <div className="w-16 h-16 rounded-full border border-red-800 flex items-center justify-center">
        <span className="text-red-400 text-2xl font-display italic">!</span>
      </div>

      <div className="text-center max-w-sm">
        <h2 className="font-display text-xl text-red-400 mb-2">
          Failed to load photos
        </h2>
        <p className="text-[#6b6560] text-sm font-light leading-relaxed">
          {message || 'An unexpected error occurred. Please refresh the page and try again.'}
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="mt-2 px-6 py-2 border border-[#c9a84c] text-[#c9a84c] text-sm font-body hover:bg-[#c9a84c] hover:text-[#0e0e0e] transition-all duration-300"
      >
        Retry
      </button>
    </div>
  )
}
