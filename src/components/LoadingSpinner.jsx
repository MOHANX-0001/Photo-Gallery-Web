/**
 * LoadingSpinner
 * Displayed while photos are being fetched from the API.
 */
export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      {/* Animated ring spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-[#2a2a2a]" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#c9a84c] animate-spin" />
      </div>

      <div className="text-center">
        <p className="font-display italic text-[#c9a84c] text-lg">
          Developing photos…
        </p>
        <p className="text-[#6b6560] text-sm mt-1 font-light">
          Fetching from Picsum
        </p>
      </div>
    </div>
  )
}
