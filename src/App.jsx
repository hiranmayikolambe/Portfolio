import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import Solarpunk3DLab from './components/Solarpunk3DLab'
import ThesisSpotlight from './components/ThesisSpotlight'
import TimelineSection from './components/TimelineSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import Versatility3DGallery from './components/Versatility3DGallery'
import LeadershipSection from './components/LeadershipSection'
import FooterSection from './components/FooterSection'
import { BotanicalCircuitDivider } from './components/SolarpunkIllustrations'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const top = document.documentElement.scrollTop || document.body.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="solarpunk-canvas min-h-screen">
      {/* Top scroll progress indicator */}
      <div
        className="fixed top-0 left-0 z-50 h-0.5 bg-gradient-to-r from-[#1B6B4A] via-[#167C80] to-[#D98A1C] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar />
      <main>
        <HeroSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <AboutSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <Solarpunk3DLab />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <ThesisSpotlight />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <TimelineSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <ProjectsSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <SkillsSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <Versatility3DGallery />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <BotanicalCircuitDivider />
        </div>
        <LeadershipSection />
      </main>
      <FooterSection />
    </div>
  )
}
