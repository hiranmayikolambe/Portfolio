import React, { useMemo, useState } from 'react'
import { Briefcase, GraduationCap, Microscope } from 'lucide-react'
import { TIMELINE_ITEMS } from '../data/portfolioData'

const FILTERS = [
  { id: 'all', label: 'All Milestones' },
  { id: 'industry', label: 'Industry & Fellowships' },
  { id: 'research', label: 'Research & Teaching' },
  { id: 'leadership', label: 'Leadership & Education' },
]

function CategoryIcon({ category }) {
  if (category === 'industry') return <Briefcase className="h-4 w-4 text-[#1B6B4A]" />
  if (category === 'research') return <Microscope className="h-4 w-4 text-[#167C80]" />
  return <GraduationCap className="h-4 w-4 text-[#D98A1C]" />
}

export default function TimelineSection() {
  const [filter, setFilter] = useState('all')

  const items = useMemo(() => {
    if (filter === 'all') return TIMELINE_ITEMS
    return TIMELINE_ITEMS.filter((item) => item.category === filter)
  }, [filter])

  return (
    <section id="timeline" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
              Chronological Trajectory
            </span>
            <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#14241B] sm:text-4xl">
              Experience, Research &amp; Academic Timeline
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A5D52] sm:text-base">
              Spanning internships in ESG, wastewater automation, generative AI, full-stack systems, and academic milestones from 2019 through 2027.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter timeline">
            {FILTERS.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#1B6B4A] text-white shadow-xs'
                      : 'border border-[#C9DEC4] bg-white text-[#344A3D] hover:border-[#1B6B4A] hover:bg-[#EEF5ED]'
                  }`}
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Vertical Solarpunk Vine Timeline */}
        <div className="relative mt-10 pl-6 sm:pl-9">
          {/* Botanical-Circuit Vertical Spine */}
          <div
            className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-gradient-to-b from-[#D98A1C] via-[#1B6B4A] to-[#167C80]/40 sm:left-3.5"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="group relative rounded-2xl border border-[#D4E4CE] bg-white/90 p-5 shadow-xs transition-all hover:border-[#8AB997] hover:shadow-md sm:p-6"
              >
                {/* Node on the spine */}
                <span
                  className="absolute top-6 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#1B6B4A] bg-[#F6F9F3] transition-colors group-hover:bg-[#F4B942] sm:-left-[33px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1B6B4A]" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6EE] px-2.5 py-0.5 text-xs font-semibold text-[#1B6B4A]">
                        <CategoryIcon category={item.category} />
                        {item.type}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#9A5E0A]">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-semibold text-[#14241B] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#167C80]">{item.organization}</p>
                  </div>
                </div>

                <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-[#3D5246]">
                  {item.highlights.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D98A1C]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#DCEAD7] bg-[#F6FAF4] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#365142]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
