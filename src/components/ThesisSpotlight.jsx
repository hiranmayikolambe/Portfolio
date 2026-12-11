import React, { useState } from 'react'
import { Atom, FlaskConical, Sparkles } from 'lucide-react'
import { THESIS_SPOTLIGHT } from '../data/portfolioData'
import { DomainIllustration } from './SolarpunkIllustrations'

export default function ThesisSpotlight() {
  const [activeStage, setActiveStage] = useState(0)
  const current = THESIS_SPOTLIGHT.stages[activeStage]

  return (
    <section id="thesis" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C9DEC4] bg-gradient-to-br from-white via-[#F9FCF6] to-[#ECF5EE] p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DCE9D7] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FDF3DB] px-3.5 py-1 text-xs font-semibold text-[#9A5E0A]">
                <FlaskConical className="h-3.5 w-3.5" />
                {THESIS_SPOTLIGHT.badge} · {THESIS_SPOTLIGHT.period}
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#14241B] sm:text-3xl">
                {THESIS_SPOTLIGHT.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#1B6B4A]">
                Guide: {THESIS_SPOTLIGHT.guide}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#42574B] sm:text-base">
                {THESIS_SPOTLIGHT.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-[#D4E4CE] bg-white px-4 py-3 lg:self-end">
              <DomainIllustration domain="water-membrane" className="h-11 w-11 shrink-0" />
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#167C80] uppercase">
                  Target Contaminants
                </div>
                <div className="text-sm font-semibold text-[#14241B]">
                  PFOA · PFOS · PFHxA · GenX
                </div>
              </div>
            </div>
          </div>

          {/* Outcome Badges */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {THESIS_SPOTLIGHT.outcomes.map((out) => (
              <div
                key={out.metric}
                className="rounded-2xl border border-[#D8E7D3] bg-white/90 px-4 py-3.5"
              >
                <div className="font-display text-xl font-bold text-[#1B6B4A]">
                  {out.metric}
                </div>
                <div className="mt-1 text-xs leading-snug text-[#4A5D52]">{out.label}</div>
              </div>
            ))}
          </div>

          {/* Interactive 3-Stage Architecture Pipeline */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#4A5D52] uppercase">
                Interactive Research Architecture
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1B6B4A]">
                <Sparkles className="h-3.5 w-3.5 text-[#D98A1C]" />
                Select a stage to inspect
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {THESIS_SPOTLIGHT.stages.map((stage, idx) => {
                const isActive = idx === activeStage
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-[#1B6B4A] bg-[#1B6B4A] text-white shadow-sm'
                        : 'border-[#D4E4CE] bg-white/80 text-[#14241B] hover:border-[#8BB899] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-[#F4B942]' : 'text-[#167C80]'
                        }`}
                      >
                        STAGE {stage.step}
                      </span>
                      <Atom className={`h-4 w-4 ${isActive ? 'text-[#CBE8D6]' : 'text-[#7AA386]'}`} />
                    </div>
                    <div className="mt-1.5 text-sm font-semibold sm:text-base">{stage.title}</div>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-[#CBE0C8] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#14241B]">
                  Stage {current.step}: {current.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#EBF5EE] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1B6B4A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3D5246] sm:text-base">
                {current.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
