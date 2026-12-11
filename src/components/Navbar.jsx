import React, { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: '3D Lab', href: '#solarpunk-3d' },
  { label: 'Thesis', href: '#thesis' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Gallery', href: '#versatility' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#D5E3CE]/80 bg-[#F6F9F3]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5">
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            className="shrink-0 transition-transform duration-300 group-hover:rotate-6"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="10" fill="#1B6B4A" />
            <path
              d="M18 7 C12 12, 12 22, 18 28 C24 22, 24 12, 18 7 Z"
              fill="#E8F4EC"
              fillOpacity="0.92"
            />
            <circle cx="18" cy="17.5" r="3" fill="#F4B942" />
            <path d="M18 10 V14.5 M18 20.5 V26" stroke="#1B6B4A" strokeWidth="1.4" />
          </svg>
          <div className="whitespace-nowrap">
            <span className="font-display block text-base font-semibold tracking-tight text-[#14241B]">
              {PROFILE.name}
            </span>
            <span className="font-mono block text-[11px] uppercase tracking-wider text-[#4A5D52]">
              Env. Engg × AI · IITB
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-[#344A3D] transition-colors hover:bg-[#E4EFE0] hover:text-[#14241B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C3D9BA] bg-white px-4 py-1.5 text-sm font-medium text-[#1B6B4A] shadow-xs transition-all hover:border-[#1B6B4A] hover:bg-[#EAF4ED]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#1B6B4A] px-4 py-1.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#145239]"
          >
            Connect
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#C9DEC4] bg-white p-2 text-[#14241B] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#D5E3CE] bg-[#F6F9F3] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#14241B] hover:bg-[#E6F0E2]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-[#C3D9BA] bg-white py-2 text-center text-sm font-medium text-[#1B6B4A]"
              >
                GitHub
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-[#1B6B4A] py-2 text-center text-sm font-medium text-white"
              >
                Connect
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
