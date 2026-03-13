import Gallery from './components/Gallery'

/**
 * App
 * Root component. Renders the page header and the Gallery.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* ── Header ── */}
      <header className="border-b border-[#1e1e1e] px-6 py-8 mb-2">
        <div className="max-w-7xl mx-auto">
          {/* Top rule line */}
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px flex-1 bg-[#c9a84c]/30" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#c9a84c] font-body font-light">
              Photography
            </span>
            <div className="h-px flex-1 bg-[#c9a84c]/30" />
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-7xl text-[#f5f0e8] text-center leading-none tracking-tight">
            Lumière
          </h1>
          <p className="font-display italic text-[#6b6560] text-center text-base mt-3">
            A curated collection of photographs
          </p>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <Gallery />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[#1e1e1e] mt-16 py-6 text-center">
        <p className="text-[#3d3d3d] text-xs font-body font-light tracking-wide">
          Photos via{' '}
          <a
            href="https://picsum.photos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors"
          >
            Picsum Photos
          </a>
        </p>
      </footer>
    </div>
  )
}
