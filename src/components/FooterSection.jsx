import React from 'react'
import { ArrowUpRight, GitBranch, Mail, MapPin } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import { PROFILE } from '../data/portfolioData'
import { SolarpunkHorizonFooter } from './SolarpunkIllustrations'

export default function FooterSection() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#D4E4CE] bg-[#F1F7ED] pt-14">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C6DCC0] bg-white/90 p-7 shadow-sm backdrop-blur-xs sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="mb-3 flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#1B6B4A] bg-[#E8F4EC] ring-2 ring-[#F4B942]/30">
                  <img
                    src={profileImg}
                    alt="Hiranmayi Kolambe"
                    className="h-full w-full scale-[1.1] object-cover object-top"
                  />
                </div>
                <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
                  Open to Research &amp; Engineering Collaborations
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#14241B] sm:text-3xl">
                Let&apos;s build sustainable, intelligent systems together.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52] sm:text-base">
                Available for research collaborations, environmental AI roles, membrane informatics, and full-stack climate data engineering.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#4A5D52]">
                <MapPin className="h-3.5 w-3.5 text-[#1B6B4A]" />
                {PROFILE.institution} · {PROFILE.location}
              </div>
            </div>

            <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B6B4A] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#145239] md:w-auto"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B8D1B4] bg-white px-6 py-2.5 text-sm font-semibold text-[#14241B] transition-colors hover:border-[#1B6B4A] hover:bg-[#EAF4ED] md:w-auto"
              >
                <GitBranch className="h-4 w-4 text-[#167C80]" />
                github.com/hiranmayikolambe
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 pb-4 text-xs text-[#4A5D52] sm:flex-row">
          <span>{PROFILE.name} · Environmental Science &amp; Engineering + AI Minor, IIT Bombay</span>
          <span className="font-mono">Solarpunk Light Edition · 2026</span>
        </div>
      </div>

      <SolarpunkHorizonFooter className="pointer-events-none -mt-4 h-28 w-full sm:h-36" />
    </footer>
  )
}
