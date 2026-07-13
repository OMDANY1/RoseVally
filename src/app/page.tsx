'use client';

import React from 'react';
import Nav from '@/components/layout/Nav';
import Hero from '@/components/sections/Hero';
import OpeningStatement from '@/components/sections/OpeningStatement';
import QatifDNA from '@/components/sections/QatifDNA';
import Services from '@/components/sections/Services';
import EditorialGallery from '@/components/sections/EditorialGallery';
import CreativeTerritory from '@/components/sections/CreativeTerritory';
import ColorSystem from '@/components/sections/ColorSystem';
import LogoSketch from '@/components/sections/LogoSketch';
import LogoConcepts from '@/components/sections/LogoConcepts';
import Personas from '@/components/sections/Personas';
import Packaging from '@/components/sections/Packaging';
import LaunchPlan from '@/components/sections/LaunchPlan';
import ClosingManifesto from '@/components/sections/ClosingManifesto';
import Footer from '@/components/layout/Footer';
import ChapterDivider from '@/components/ui/ChapterDivider';

export default function Home() {
  return (
    <div className="min-h-screen bg-warm-white font-sans text-deep-earth antialiased selection:bg-powder-pink selection:text-deep-earth relative grid-backdrop">
      {/* Navigation */}
      <Nav />

      {/* Page Sections */}
      <main>
        {/* Cinematic Intro */}
        <Hero />

        {/* Chapter 01: Brand Vision & Qatif DNA */}
        <ChapterDivider
          id="qatif"
          num="01"
          titleKey="chapter.01.title"
          subtitleKey="chapter.01.sub"
        />
        <QatifDNA />
        <OpeningStatement />

        {/* Chapter 02: Design Philosophy & Services */}
        <ChapterDivider
          id="strategy"
          num="02"
          titleKey="chapter.02.title"
          subtitleKey="chapter.02.sub"
        />
        <Services />
        <EditorialGallery />

        {/* Chapter 03: Creative Territories (Immersive Slides) */}
        <ChapterDivider
          id="territories"
          num="03"
          titleKey="chapter.03.title"
          subtitleKey="chapter.03.sub"
        />
        <CreativeTerritory />

        {/* Chapter 04: Visual Identity Assets & Architecture */}
        <ChapterDivider
          id="identity"
          num="04"
          titleKey="chapter.04.title"
          subtitleKey="chapter.04.sub"
        />
        <LogoSketch />
        <LogoConcepts />
        <ColorSystem />
        <Packaging />

        {/* Chapter 05: Target Audience & Concierge Experience */}
        <ChapterDivider
          id="digital"
          num="05"
          titleKey="chapter.05.title"
          subtitleKey="chapter.05.sub"
        />
        <Personas />

        {/* Chapter 06: Brand Launch & Seeding Strategy */}
        <ChapterDivider
          id="launch"
          num="06"
          titleKey="chapter.06.title"
          subtitleKey="chapter.06.sub"
        />
        <LaunchPlan />

        {/* Closing Narrative */}
        <ClosingManifesto />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
