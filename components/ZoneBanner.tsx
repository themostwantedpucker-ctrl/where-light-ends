'use client';

import { motion } from 'framer-motion';
import type { OceanZone } from '@/data/zones';

interface ZoneBannerProps {
  zone: OceanZone;
}

/**
 * Full-width cinematic zone transition banner.
 * Appears when the user crosses into a new ocean zone.
 */
export default function ZoneBanner({ zone }: ZoneBannerProps) {
  return (
    <motion.div
      className="relative w-full flex flex-col items-center justify-center py-40 md:py-56"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
    >
      {/* Subtle horizontal line */}
      <motion.div
        className="w-16 h-px bg-ocean-400/20 mb-8"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      {/* Zone subtitle */}
      <motion.p
        className="zone-subtitle mb-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        {zone.subtitle} · {zone.minDepth.toLocaleString()}m–
        {zone.maxDepth.toLocaleString()}m
      </motion.p>

      {/* Zone name */}
      <motion.h2
        className="zone-title text-3xl md:text-5xl lg:text-6xl mb-6 text-center px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        {zone.name}
      </motion.h2>

      {/* Description */}
      <motion.p
        className="max-w-lg text-center text-sm md:text-base font-light text-deep-400 leading-relaxed px-6"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        {zone.description}
      </motion.p>

      {/* Environmental stats */}
      <motion.div
        className="flex gap-8 mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        <div className="text-center">
          <div className="text-[9px] tracking-[0.2em] uppercase text-deep-500 mb-1">
            Temperature
          </div>
          <div className="text-xs text-white/50">{zone.temperatureRange}</div>
        </div>
        <div className="text-center">
          <div className="text-[9px] tracking-[0.2em] uppercase text-deep-500 mb-1">
            Pressure
          </div>
          <div className="text-xs text-white/50">{zone.pressureRange}</div>
        </div>
        <div className="text-center">
          <div className="text-[9px] tracking-[0.2em] uppercase text-deep-500 mb-1">
            Light
          </div>
          <div className="text-xs text-white/50">{zone.lightLevel}</div>
        </div>
      </motion.div>

      {/* Subtle horizontal line */}
      <motion.div
        className="w-16 h-px bg-ocean-400/20 mt-8"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1.5 }}
      />
    </motion.div>
  );
}
