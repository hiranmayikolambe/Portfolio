import React from 'react'
import { ArrowDownRight, Compass, Cpu, Leaf, Mail } from 'lucide-react'
import { HERO_METRICS, PROFILE } from '../data/portfolioData'
import { HeroSolarpunkIllustration } from './SolarpunkIllustrations'

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C8DEC1] bg-white/90 px-3.5 py-1.5 shadow-xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B6B4A]">
                <Leaf className="h-3.5 w-3.5" />
                Environmental Science &amp; Engg.
              </span>
              <span className="text-[#9AB59E]">/</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#167C80]">
                <Cpu className="h-3.5 w-3.5" />
                AI &amp; Data Science Minor
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[#14241B] sm:text-5xl lg:text-[3.35rem]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 text-base leading-relaxed font-medium text-[#2E4639] sm:text-lg">
              {PROFILE.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5D52] sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B6B4A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#145239]"
              >
                Explore 15 Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 rounded-full border border-[#B8D1B4] bg-white px-6 py-3 text-sm font-semibold text-[#14241B] shadow-xs transition-all hover:border-[#1B6B4A] hover:bg-[#EDF5EC]"
              >
                <Compass className="h-4 w-4 text-[#D98A1C]" />
                Journey &amp; Experience
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#167C80] transition-colors hover:text-[#1B6B4A]"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative rounded-3xl border border-[#D4E4CE] bg-gradient-to-br from-white/90 via-[#F4F9F0]/80 to-[#E5F2EE]/80 p-3 shadow-sm sm:p-5">
              <HeroSolarpunkIllustration className="h-auto w-full" />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#D7E6D2] px-2 pt-3 text-xs text-[#4A5D52]">
                <span className="font-mono font-medium text-[#1B6B4A]">
                  SOLARPUNK RESEARCH SYSTEMS
                </span>
                <span>IIT Bombay · Graduating 2027 · {PROFILE.credits}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quantified Metric Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#D4E4CE] bg-white/85 p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#9EC4A6]"
            >
              <div className="font-display text-2xl font-bold text-[#1B6B4A] sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-semibold tracking-wide text-[#14241B] uppercase">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[#4A5D52]">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
