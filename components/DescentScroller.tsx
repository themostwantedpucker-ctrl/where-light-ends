'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { speciesData, Species } from '@/data/species';
import { OCEAN_ZONES, MAX_DEPTH } from '@/data/zones';
import OceanCanvas from './OceanCanvas';
import OceanFooter from './OceanFooter';
import DepthIndicator from './DepthIndicator';
import HeroIntro from './HeroIntro';
import ZoneBanner from './ZoneBanner';
import CreatureCard from './CreatureCard';
import ScientificOverlay from './ScientificOverlay';
import Encyclopedia from './Encyclopedia';
import { BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Linear scroll mapping: each meter of depth corresponds to a fixed
 * number of viewport-height units. The total scrollable height is
 * enormous (reflecting 11,000m of ocean), giving the deep zones a
 * genuinely vast, almost oppressive amount of empty scrolling —
 * conveying the psychological reality of just how deep the ocean is.
 *
 * We use 0.5vh per meter, so the total scrollable content is ~5500vh.
 * This is large but manageable. Users will feel the depth.
 */
const VH_PER_METER = 0.5;
const TOTAL_VH = MAX_DEPTH * VH_PER_METER; // 5500vh

/**
 * Convert a depth in meters to a CSS top position in vh.
 * We add 100vh for the hero intro section at the top.
 */
function depthToVh(depthMeters: number): number {
  return 100 + depthMeters * VH_PER_METER;
}

export default function DescentScroller() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentDepth, setCurrentDepth] = useState(0);
  const [depthProgress, setDepthProgress] = useState(0);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [encyclopediaOpen, setEncyclopediaOpen] = useState(false);

  // Group species by zone for rendering
  const speciesByZone = OCEAN_ZONES.map((zone) => ({
    zone,
    creatures: speciesData.filter((s) => {
      const midDepth = (s.minDepth + s.maxDepth) / 2;
      return midDepth >= zone.minDepth && midDepth < zone.maxDepth;
    }),
  }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master scroll trigger that maps scroll position to depth
      ScrollTrigger.create({
        trigger: scrollContainerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress;
          const depth = progress * MAX_DEPTH;
          setCurrentDepth(depth);
          setDepthProgress(progress);
        },
      });
    }, scrollContainerRef);

    return () => ctx.revert();
  }, []);

  const handleSelectSpecies = useCallback((species: Species) => {
    setSelectedSpecies(species);
  }, []);

  const handleCloseOverlay = useCallback(() => {
    setSelectedSpecies(null);
  }, []);

  return (
    <>
      {/* Three.js atmospheric background */}
      <OceanCanvas depthProgress={depthProgress} />

      {/* Fixed depth HUD */}
      <DepthIndicator currentDepth={currentDepth} />

      {/* Encyclopedia button */}
      <button
        onClick={() => setEncyclopediaOpen(true)}
        className="fixed top-6 right-6 z-40 glass-panel rounded-full px-4 py-2.5 flex items-center gap-2 hover:bg-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400 group"
        aria-label="Open Marine Encyclopedia"
      >
        <BookOpen className="w-4 h-4 text-ocean-400/60 group-hover:text-ocean-300 transition-colors" />
        <span className="text-[10px] tracking-[0.15em] uppercase text-deep-400 group-hover:text-deep-200 transition-colors hidden md:inline">
          Encyclopedia
        </span>
      </button>

      {/* Scrollable content container */}
      <div
        ref={scrollContainerRef}
        className="relative z-10"
        style={{ height: `${TOTAL_VH + 100}vh` }} // +100vh for hero
      >
        {/* Hero intro at top */}
        <div style={{ height: '100vh' }}>
          <HeroIntro />
        </div>

        {/* Ocean zones and creatures */}
        {speciesByZone.map(({ zone, creatures }) => (
          <div key={zone.id}>
            {/* Zone banner at the start of each zone */}
            <div
              className="absolute w-full"
              style={{ top: `${depthToVh(zone.minDepth)}vh` }}
            >
              <ZoneBanner zone={zone} />
            </div>

            {/* Creature cards placed at their scientifically correct depth */}
            {creatures.map((creature, i) => {
              const placementDepth = (creature.minDepth + creature.maxDepth) / 2;
              return (
                <div
                  key={creature.id}
                  className="absolute w-full"
                  style={{ top: `${depthToVh(placementDepth)}vh` }}
                >
                  <div className="py-8">
                    <CreatureCard
                      species={creature}
                      onSelect={handleSelectSpecies}
                      alignment={i % 2 === 0 ? 'left' : 'right'}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {/* Mariana Trench marker near the bottom */}
        <div
          className="absolute w-full flex flex-col items-center justify-center py-32"
          style={{ top: `${depthToVh(10920)}vh` }}
        >
          <div className="text-center">
            <p className="zone-subtitle mb-4">Challenger Deep · Mariana Trench</p>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-white/80 mb-3">
              10,920 meters
            </h2>
            <p className="text-sm text-deep-500 max-w-sm mx-auto">
              The deepest point on Earth. You have descended further than
              Mount Everest is tall. Only three crewed expeditions have
              reached this depth.
            </p>
          </div>
        </div>
      </div>

      {/* Styled footer at the very bottom */}
      <div className="relative z-10">
        <OceanFooter />
      </div>

      {/* Scientific detail overlay */}
      <ScientificOverlay
        species={selectedSpecies}
        onClose={handleCloseOverlay}
      />

      {/* Encyclopedia modal */}
      <Encyclopedia
        species={speciesData}
        isOpen={encyclopediaOpen}
        onClose={() => setEncyclopediaOpen(false)}
        onSelectSpecies={handleSelectSpecies}
      />
    </>
  );
}
