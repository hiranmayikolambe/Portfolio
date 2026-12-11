import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ThesisSpotlight from './components/ThesisSpotlight'
import TimelineSection from './components/TimelineSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import LeadershipSection from './components/LeadershipSection'
import FooterSection from './components/FooterSection'
import { BotanicalCircuitDivider } from './components/SolarpunkIllustrations'

export default function App() {
  return (
    <div className="solarpunk-canvas min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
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
        <LeadershipSection />
      </main>
      <FooterSection />
    </div>
  )
}
