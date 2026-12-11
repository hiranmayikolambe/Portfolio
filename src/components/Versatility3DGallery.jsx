import React, { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { VERSATILITY_GALLERY } from '../data/portfolioData'

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Highlights' },
  { id: 'campus', label: 'IIT Bombay & Leadership' },
  { id: 'arts', label: 'Classical Arts & Stage' },
  { id: 'honors', label: 'Certificates & Trophies' },
]

export default function Versatility3DGallery() {
  const [filter, setFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxItem, setLightboxItem] = useState(null)

  const items = useMemo(() => {
    if (filter === 'all') return VERSATILITY_GALLERY
    return VERSATILITY_GALLERY.filter((item) => item.category === filter)
  }, [filter])

  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1))
  const activeItem = items[safeIndex]

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter)
    setActiveIndex(0)
  }

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % items.length)

  return (
    <section id="versatility" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
              From About-Me Deck · Beyond Engineering
            </span>
            <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#14241B] sm:text-4xl">
              3D Versatility &amp; Milestones Showcase
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A5D52] sm:text-base">
              Rotate through the 3D perspective stage to explore IIT Bombay campus life, conference delegations, classical Bharatanatyam, visual arts awards, and academic certificates.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#1B6B4A] text-white shadow-xs'
                      : 'border border-[#C9DEC4] bg-white text-[#344A3D] hover:border-[#1B6B4A] hover:bg-[#EDF5EC]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3D Perspective Coverflow Stage */}
        <div className="mt-9 rounded-3xl border border-[#C9DEC4] bg-gradient-to-b from-white/95 via-[#F5FAF2] to-[#EAF3E7] p-5 shadow-sm sm:p-8">
          <div className="perspective-1200 relative flex h-[340px] items-center justify-center overflow-hidden sm:h-[400px]">
            {items.map((item, idx) => {
              let offset = idx - safeIndex
              if (items.length > 3) {
                if (offset > items.length / 2) offset -= items.length
                if (offset < -items.length / 2) offset += items.length
              }

              const abs = Math.abs(offset)
              const visible = abs <= 2
              const isCenter = offset === 0

              const translateX = offset * 175
              const translateZ = -abs * 110
              const rotateY = offset * -24
              const scale = isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14)
              const opacity = !visible ? 0 : isCenter ? 1 : Math.max(0.35, 0.82 - abs * 0.22)

              return (
                <div
                  key={item.id}
                  onClick={() => (isCenter ? setLightboxItem(item) : setActiveIndex(idx))}
                  role="button"
                  tabIndex={visible ? 0 : -1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      if (isCenter) setLightboxItem(item)
                      else setActiveIndex(idx)
                    }
                  }}
                  aria-label={item.title}
                  className="preserve-3d absolute cursor-pointer transition-all duration-500 ease-out"
                  style={{
                    zIndex: 30 - abs,
                    opacity,
                    pointerEvents: visible ? 'auto' : 'none',
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  }}
                >
                  <div
                    className={`w-[250px] overflow-hidden rounded-2xl border bg-white shadow-lg sm:w-[340px] ${
                      isCenter ? 'border-[#1B6B4A] ring-2 ring-[#F4B942]/45' : 'border-[#C9DEC4]'
                    }`}
                  >
                    <div className="relative h-[210px] w-full overflow-hidden bg-[#EEF5EA] sm:h-[255px]">
                      {item.ambientContain ? (
                        <>
                          <img
                            src={item.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
                            style={{ objectPosition: '50% 15%' }}
                          />
                          <img
                            src={item.image}
                            alt={item.title}
                            className="relative z-10 h-full w-full object-contain p-1 transition-transform duration-500 hover:scale-105"
                          />
                        </>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          style={{ objectPosition: item.objectPosition || '50% 20%' }}
                        />
                      )}
                      {isCenter && (
                        <span className="absolute right-2.5 bottom-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#14241B]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
                          <Expand className="h-3 w-3" />
                          Inspect
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 sm:p-4">
                      <div className="font-mono text-[10px] font-semibold text-[#9A5E0A] uppercase">
                        {item.subtitle}
                      </div>
                      <h3 className="font-display mt-0.5 truncate text-base font-semibold text-[#14241B] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Active Card Details & 3D Deck Controls */}
          {activeItem && (
            <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-[#D8E7D3] pt-5 sm:flex-row">
              <div className="max-w-2xl text-center sm:text-left">
                <div className="font-mono text-xs font-semibold text-[#1B6B4A]">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} ·{' '}
                  {activeItem.title}
                </div>
                <p className="mt-1 text-sm text-[#3D5246]">{activeItem.caption}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B8D1B4] bg-white text-[#14241B] shadow-xs transition-colors hover:border-[#1B6B4A] hover:bg-[#EAF4ED]"
                  aria-label="Previous milestone card"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(activeItem)}
                  className="rounded-full border border-[#B8D1B4] bg-white px-4 py-2 text-xs font-semibold text-[#1B6B4A] shadow-xs hover:border-[#1B6B4A] hover:bg-[#EAF4ED]"
                >
                  Full View
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B6B4A] text-white shadow-xs transition-colors hover:bg-[#145239]"
                  aria-label="Next milestone card"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {/* Quick Thumbnail Strip */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-11 w-14 overflow-hidden rounded-lg border-2 transition-all ${
                  idx === safeIndex
                    ? 'scale-105 border-[#1B6B4A] ring-2 ring-[#F4B942]/50'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
                aria-label={`Select ${item.title}`}
              >
                <img
                  src={item.image}
                  alt=""
                  className={item.ambientContain ? 'h-full w-full bg-[#EEF5EA] object-contain' : 'h-full w-full object-cover'}
                  style={item.ambientContain ? undefined : { objectPosition: item.objectPosition || '50% 18%' }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14241B]/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#C9DEC4] bg-[#F8FBF6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9DEC4] bg-white/95 text-[#14241B] shadow-sm hover:bg-[#EAF4ED]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex max-h-[65vh] items-center justify-center bg-[#EBF3E6] p-4">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[60vh] w-auto rounded-xl object-contain shadow-sm"
              />
            </div>
            <div className="p-6">
              <span className="font-mono text-xs font-semibold text-[#9A5E0A] uppercase">
                {lightboxItem.subtitle}
              </span>
              <h3 className="font-display mt-1 text-2xl font-semibold text-[#14241B]">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D5246]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
