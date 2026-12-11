import React from 'react'
import { Award, Users } from 'lucide-react'
import { LEADERSHIP_AND_HONORS } from '../data/portfolioData'

export default function LeadershipSection() {
  return (
    <section id="leadership" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#167C80] uppercase">
            Community, Recognition &amp; Arts
          </span>
          <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#14241B] sm:text-4xl">
            Leadership, Fellowships &amp; Honors
          </h2>
          <p className="mt-2 text-sm text-[#4A5D52] sm:text-base">
            Building student ecosystems at IIT Bombay while bridging sustainability outreach, visual arts, and classical dance.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Positions of Responsibility */}
          <div className="rounded-3xl border border-[#D4E4CE] bg-white/95 p-6 shadow-xs lg:col-span-7 sm:p-7">
            <div className="mb-5 flex items-center gap-2.5 border-b border-[#E5EFE0] pb-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F4EC] text-[#1B6B4A]">
                <Users className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#14241B]">
                Positions of Responsibility
              </h3>
            </div>

            <div className="space-y-5">
              {LEADERSHIP_AND_HONORS.roles.map((item) => (
                <div
                  key={item.role}
                  className="rounded-2xl border border-[#E4EFE0] bg-[#F8FBF6] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-[#14241B]">{item.role}</h4>
                    <span className="font-mono text-xs font-medium text-[#9A5E0A]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#42574B]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Honors, Certifications & Extracurriculars */}
          <div className="rounded-3xl border border-[#D4E4CE] bg-gradient-to-b from-white to-[#F4F9F1] p-6 shadow-xs lg:col-span-5 sm:p-7">
            <div className="mb-5 flex items-center gap-2.5 border-b border-[#E5EFE0] pb-3.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF3DB] text-[#B86E08]">
                <Award className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#14241B]">
                Honors &amp; Beyond Engineering
              </h3>
            </div>

            <div className="space-y-4">
              {LEADERSHIP_AND_HONORS.honors.map((honor) => (
                <div key={honor.title} className="border-l-2 border-[#D98A1C] pl-3.5">
                  <h4 className="text-sm font-semibold text-[#14241B]">{honor.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5D52] sm:text-sm">
                    {honor.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
