import React from 'react'
import { ABOUT_STORY } from '../data/portfolioData'
import { DomainIllustration, HeroSolarpunkIllustration } from './SolarpunkIllustrations'

export default function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-6 bg-[#D98A1C]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
                {ABOUT_STORY.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold text-[#14241B] sm:text-4xl">
              {ABOUT_STORY.title}
            </h2>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#3D5246] sm:text-base">
              {ABOUT_STORY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {ABOUT_STORY.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#D4E4CE] bg-white/90 p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#8AB997]"
                >
                  <div className="flex items-center gap-3">
                    <DomainIllustration domain={pillar.domain} className="h-9 w-9 shrink-0" />
                    <h3 className="font-display text-base font-semibold text-[#14241B]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A5D52]">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#D4E4CE] bg-gradient-to-br from-white/95 via-[#F4F9F0]/85 to-[#E5F2EE]/80 p-4 shadow-sm sm:p-6">
              <HeroSolarpunkIllustration className="h-auto w-full" />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#D7E6D2] px-2 pt-3 text-xs text-[#4A5D52]">
                <span className="font-mono font-medium text-[#1B6B4A]">
                  BIODOME × NEURAL ARCHITECTURE
                </span>
                <span>Solarpunk Synthesis · Environment + AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
