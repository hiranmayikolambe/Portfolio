import React, { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronUp, Search, X } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData'
import { DomainIllustration } from './SolarpunkIllustrations'

export default function ProjectsSection() {
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      const catMatch = category === 'all' || p.category === category
      if (!catMatch) return false
      if (!q) return true
      const haystack = `${p.title} ${p.subtitle} ${p.guide} ${p.tags.join(' ')} ${p.bullets.join(' ')}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [category, query])

  const isDefaultView = category === 'all' && query.trim() === ''
  const visibleProjects = isDefaultView && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section id="projects" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
              Selected Engineering &amp; Research Portfolio
            </span>
            <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#14241B] sm:text-4xl">
              Projects Across Environment &amp; AI
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A5D52] sm:text-base">
              Fifteen research, course, and independent builds spanning membrane poly-informatics, GRI ESG engines, hydrology, deep learning, and Web3 systems.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B7466]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tool, model, topic..."
              className="w-full rounded-full border border-[#C9DEC4] bg-white py-2 pr-4 pl-10 text-sm text-[#14241B] placeholder-[#6B8174] shadow-xs focus:border-[#1B6B4A] focus:outline-none"
              aria-label="Search projects"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat.id).length
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#1B6B4A] text-white shadow-xs'
                    : 'border border-[#C9DEC4] bg-white text-[#344A3D] hover:border-[#1B6B4A] hover:bg-[#EDF5EC]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'text-[#F4B942]' : 'text-[#6A8073]'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#B9D1B4] bg-white/70 p-10 text-center">
            <p className="text-sm font-medium text-[#4A5D52]">
              No projects match &ldquo;{query}&rdquo;. Clear the search filter to browse all 15 builds.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
              className="mt-3 rounded-full bg-[#1B6B4A] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#D4E4CE] bg-white/95 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1B6B4A] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <DomainIllustration domain={project.category} className="h-11 w-11 shrink-0" />
                      <div>
                        <span className="font-mono text-[11px] font-semibold tracking-wide text-[#9A5E0A] uppercase">
                          {project.period}
                        </span>
                        <h3 className="font-display mt-0.5 text-lg leading-snug font-semibold text-[#14241B]">
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-[#167C80]">
                          {project.subtitle} · {project.guide}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4E4CE] bg-[#F7FAF5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1B6B4A] transition-colors hover:border-[#1B6B4A] hover:bg-[#E7F4EC]"
                      aria-label={`Inspect ${project.title}`}
                    >
                      Inspect
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Impact Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.impactBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full bg-[#FDF3DB] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#8C5305]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3D5246]">
                    {project.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B6B4A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E6EFE2] pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#EFF6EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1B6B4A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {isDefaultView && filtered.length > 6 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#B8D1B4] bg-white px-6 py-2.5 text-sm font-semibold text-[#1B6B4A] shadow-xs transition-all hover:border-[#1B6B4A] hover:bg-[#EAF4ED]"
            >
              {showAll ? (
                <>
                  Show Fewer Projects
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  View All {filtered.length} Projects
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14241B]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#C9DEC4] bg-[#F8FBF6] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9DEC4] bg-white text-[#14241B] hover:bg-[#EAF4ED]"
              aria-label="Close project details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-4 pr-10">
              <DomainIllustration domain={selectedProject.category} className="h-12 w-12 shrink-0" />
              <div>
                <span className="font-mono text-xs font-semibold text-[#9A5E0A] uppercase">
                  {selectedProject.period}
                </span>
                <h3 className="font-display mt-0.5 text-2xl font-semibold text-[#14241B]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-[#167C80]">
                  {selectedProject.subtitle} · Guide: {selectedProject.guide}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.impactBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-[#FDF3DB] px-3 py-1 font-mono text-xs font-semibold text-[#8C5305]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#344A3D] sm:text-base">
              {selectedProject.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#1B6B4A]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#DCEAD7] pt-5">
              <div className="font-mono text-[11px] font-semibold text-[#4A5D52] uppercase">
                Tools &amp; Methods
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#CBE0C8] bg-white px-3 py-1 font-mono text-xs font-medium text-[#1B6B4A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
