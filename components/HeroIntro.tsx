'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * SVG wave that separates sky from ocean.
 * Positioned at the bottom of the hero section.
 */
function OceanWaveDivider() {
  return (
    <div className="absolute bottom-0 left-0 w-full" style={{ lineHeight: 0 }}>
      {/* Foamy white crest */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative w-full"
        style={{ height: '60px', display: 'block' }}
      >
        <path
          d="M0,80 C120,40 240,100 360,70 C480,40 600,90 720,75 C840,60 960,95 1080,70 C1200,45 1320,80 1440,65 L1440,120 L0,120 Z"
          fill="rgba(255,255,255,0.15)"
        />
        <path
          d="M0,90 C160,60 280,100 420,80 C560,60 680,95 800,82 C920,70 1060,98 1200,78 C1300,65 1380,85 1440,75 L1440,120 L0,120 Z"
          fill="rgba(255,255,255,0.08)"
        />
      </svg>
      {/* Teal ocean water start */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="relative w-full -mt-1"
        style={{ height: '40px', display: 'block' }}
      >
        <path
          d="M0,0 C180,30 360,5 540,20 C720,35 900,10 1080,25 C1260,40 1380,15 1440,20 L1440,80 L0,80 Z"
          fill="#0891b2"
        />
      </svg>
    </div>
  );
}

/**
 * Hero intro section at the very top of the page (0m).
 * Features a sky gradient at the top that transitions into
 * ocean water via a wavy shoreline divider — like the reference.
 */
export default function HeroIntro() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #87CEEB 0%, #B0E0E6 25%, #ADD8E6 50%, #7EC8D8 70%, #4AAFB6 85%, #0891b2 100%)',
      }}
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
      >
        <p className="zone-subtitle mb-6 tracking-[0.35em]" style={{ color: 'rgba(30, 60, 80, 0.7)' }}>
          An Interactive Deep Ocean Exploration
        </p>

        <h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-wide"
          style={{ color: 'rgba(15, 23, 42, 0.85)' }}
        >
          Where Light Ends
        </h1>

        <p
          className="max-w-md mx-auto text-sm md:text-base font-light leading-relaxed"
          style={{ color: 'rgba(30, 60, 80, 0.65)' }}
        >
          Descend from the sunlit surface to 11,000 meters below.
          Explore every layer of the ocean, from coral reefs to the
          deepest trenches on Earth.
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-24 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase" style={{ color: 'rgba(15, 23, 42, 0.5)' }}>
          Begin Descent
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5" style={{ color: 'rgba(15, 23, 42, 0.35)' }} />
        </motion.div>
      </motion.div>

      {/* Surface depth label */}
      <motion.div
        className="absolute top-6 right-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(15, 23, 42, 0.4)' }}>
          Sea Level · 0m
        </span>
      </motion.div>

      {/* Wave separator between sky and ocean */}
      <OceanWaveDivider />
    </section>
  );
}
