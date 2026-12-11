import React, { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, Compass, Mail } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import { HERO_STATS_STRIP, HERO_TAGS, PROFILE } from '../data/portfolioData'

function AnimatedStatNumber({ target, decimals = 0, suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true
          obs.disconnect()
          const duration = 1200
          const start = performance.now()
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setVal(eased * target)
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  )
}

export default function HeroSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })
  }

  return (
    <>
      <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
        {/* Diagonal Solarpunk backdrop similar to layout reference */}
        <div
          className="pointer-events-none absolute top-0 right-0 hidden h-full w-[52%] bg-[#EAF2E5]/85 lg:block"
          style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-56 w-[38%] bg-gradient-to-tr from-[#F4B942]/12 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#D98A1C]" />
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#1B6B4A] uppercase">
                  IIT Bombay · AI &amp; Data Science Minor
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[0.98] font-medium tracking-tight text-[#14241B] sm:text-6xl lg:text-[4.35rem]">
                {PROFILE.firstName}
                <br />
                <em className="font-normal text-[#1B6B4A] italic">{PROFILE.lastName}</em>
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-medium tracking-[0.14em] text-[#4A5D52] uppercase sm:text-sm">
                {PROFILE.rolesLine.map((role, idx) => (
                  <React.Fragment key={role}>
                    {idx > 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#D98A1C]" />}
                    <span>{role}</span>
                  </React.Fragment>
                ))}
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#344A3D] sm:text-lg">
                <strong className="font-semibold text-[#14241B]">{PROFILE.subtitle}</strong>{' '}
                {PROFILE.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#thesis"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B6B4A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#145239]"
                >
                  Explore Research
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#solarpunk-3d"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8D1B4] bg-white px-6 py-3 text-sm font-semibold text-[#14241B] shadow-xs transition-all hover:border-[#1B6B4A] hover:bg-[#EDF5EC]"
                >
                  <Compass className="h-4 w-4 text-[#D98A1C]" />
                  Interactive 3D Lab
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#167C80] transition-colors hover:text-[#1B6B4A]"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {HERO_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#CBE0C8] bg-white/85 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-[#385243] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Framed 3D-Tilt Profile Portrait (Reference Layout Style) */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div
                className="perspective-1200 relative"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className="preserve-3d relative h-[400px] w-[300px] transition-transform duration-200 ease-out sm:h-[460px] sm:w-[350px]"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  {/* Outer architectural border frame */}
                  <div className="absolute inset-0 border border-[#9EC4A6] bg-white/40" />

                  {/* Inner cropped photo */}
                  <div className="absolute inset-3 overflow-hidden bg-[#E5EFE0] shadow-md">
                    <img
                      src={profileImg}
                      alt="Hiranmayi Kolambe portrait"
                      className="h-full w-full scale-[1.06] object-cover object-top"
                    />
                    {/* Dynamic 3D sunlight sheen */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-200"
                      style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(244, 185, 66, 0.25), transparent 60%)`,
                      }}
                    />
                  </div>

                  {/* Corner framing brackets */}
                  <div
                    className="pointer-events-none absolute -top-2.5 -left-2.5 h-8 w-8 border-t-2 border-l-2 border-[#1B6B4A]"
                    style={{ transform: 'translateZ(18px)' }}
                  />
                  <div
                    className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-8 w-8 border-r-2 border-b-2 border-[#D98A1C]"
                    style={{ transform: 'translateZ(18px)' }}
                  />

                  {/* Vertical right tag */}
                  <div
                    className="hidden border border-[#EBD39D] bg-[#FDF5E2] px-2 py-3 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8E5709] uppercase shadow-xs sm:block"
                    style={{
                      position: 'absolute',
                      top: '22px',
                      right: '-18px',
                      writingMode: 'vertical-rl',
                      transform: 'translateZ(28px)',
                    }}
                  >
                    IIT BOMBAY · &apos;27
                  </div>

                  {/* Bottom-left floating credential card */}
                  <div
                    className="absolute bottom-7 -left-4 border border-[#C6DCC0] bg-[#F8FBF6]/95 px-4 py-3 shadow-lg backdrop-blur-xs sm:-left-9"
                    style={{ transform: 'translateZ(36px)' }}
                  >
                    <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#167C80] uppercase">
                      Current Standing
                    </div>
                    <div className="font-display mt-0.5 text-base font-medium text-[#14241B]">
                      CPI <em className="font-semibold text-[#1B6B4A] italic">{PROFILE.cpi}</em> · Dual Degree
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Column Animated Stat Strip (inspired by layout reference) */}
      <div className="border-y border-[#D4E4CE] bg-[#EDF4E9]/85">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#D4E4CE] sm:grid-cols-5 sm:divide-x sm:divide-y-0">
          {HERO_STATS_STRIP.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 py-6 text-center ${
                idx === HERO_STATS_STRIP.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="font-display text-3xl font-medium text-[#1B6B4A] italic sm:text-4xl">
                <AnimatedStatNumber
                  target={stat.target}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-1.5 whitespace-pre-line font-mono text-[11px] leading-snug tracking-wider text-[#4A5D52] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
