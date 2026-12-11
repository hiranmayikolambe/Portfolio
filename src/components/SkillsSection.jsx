import React, { useState } from 'react'
import { SKILL_PILLARS } from '../data/portfolioData'
import { DomainIllustration } from './SolarpunkIllustrations'

export default function SkillsSection() {
  const [selectedPillar, setSelectedPillar] = useState(null)

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
            Technical Ecosystem
          </span>
          <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#14241B] sm:text-4xl">
            Interdisciplinary Skills &amp; Simulation Stack
          </h2>
          <p className="mt-2 text-sm text-[#4A5D52] sm:text-base">
            Combining scientific machine learning, molecular cheminformatics, full-stack data engineering, and industry-grade environmental process simulators.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {SKILL_PILLARS.map((pillar) => {
            const isHighlighted = selectedPillar === pillar.id
            return (
              <div
                key={pillar.id}
                onMouseEnter={() => setSelectedPillar(pillar.id)}
                onMouseLeave={() => setSelectedPillar(null)}
                className={`rounded-2xl border p-6 transition-all ${
                  isHighlighted
                    ? 'border-[#1B6B4A] bg-white shadow-md'
                    : 'border-[#D4E4CE] bg-white/90 shadow-xs'
                }`}
              >
                <div className="flex items-start gap-4">
                  <DomainIllustration domain={pillar.domain} className="h-12 w-12 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#14241B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5D52]">{pillar.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#DAE8D5] bg-[#F7FAF5] px-3 py-1.5 font-mono text-xs font-medium text-[#1D3B2B] transition-colors hover:border-[#1B6B4A] hover:bg-[#E8F4EC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
