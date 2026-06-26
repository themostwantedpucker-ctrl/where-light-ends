'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Species } from '@/data/species';
import { Waves } from 'lucide-react';

interface CreatureCardProps {
  species: Species;
  onSelect: (species: Species) => void;
  alignment?: 'left' | 'right';
}

function getConservationBadge(status: string): { className: string; label: string } {
  const s = status.toLowerCase();
  if (s.includes('critically')) return { className: 'badge-cr', label: 'CR' };
  if (s.includes('endangered')) return { className: 'badge-en', label: 'EN' };
  if (s.includes('vulnerable')) return { className: 'badge-vu', label: 'VU' };
  if (s.includes('near')) return { className: 'badge-nt', label: 'NT' };
  if (s.includes('least')) return { className: 'badge-lc', label: 'LC' };
  return { className: 'badge-ne', label: 'NE' };
}

/**
 * Inline creature card displayed within the ocean descent scroll.
 * Each card shows a creature's name, scientific name, depth range,
 * and conservation status badge. The description is hidden by default
 * and revealed on hover. Clicking opens the ScientificOverlay.
 */
export default function CreatureCard({ species, onSelect, alignment = 'left' }: CreatureCardProps) {
  const badge = getConservationBadge(species.conservationStatus);
  const isRight = alignment === 'right';
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`relative flex ${isRight ? 'justify-end' : 'justify-start'} px-6 md:px-20 lg:px-32`}
      initial={{ opacity: 0, x: isRight ? 60 : -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={() => onSelect(species)}
        className="creature-card glass-panel rounded-2xl p-6 md:p-8 max-w-md w-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-950"
        aria-label={`Learn more about ${species.commonName}`}
      >
        {/* Header with icon */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-serif text-xl md:text-2xl font-light text-white/90 group-hover:text-ocean-300 transition-colors duration-500">
              {species.commonName}
            </h3>
            <p className="text-xs italic text-deep-400 mt-1">
              {species.scientificName}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-ocean-500/10 flex items-center justify-center group-hover:bg-ocean-500/20 transition-colors duration-500">
              <Waves className="w-4 h-4 text-ocean-400/60" />
            </div>
          </div>
        </div>

        {/* Creature Illustration Display - Hovering this triggers description reveal */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full h-44 rounded-xl border border-white/5 bg-deep-950/40 overflow-hidden mb-4 flex items-center justify-center group-hover:border-ocean-500/20 transition-colors duration-500 shadow-inner"
        >
          <img
            src={species.image}
            alt={species.commonName}
            className="object-contain w-full h-full p-4 transition-transform duration-700 ease-out group-hover:scale-105 filter drop-shadow-[0_4px_16px_rgba(8,145,178,0.25)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-950/20 to-transparent pointer-events-none" />
        </div>

        {/* Description — hidden by default, revealed on picture hover */}
        <div
          className="overflow-hidden transition-all duration-500 ease-out"
          style={{
            maxHeight: isHovered ? '160px' : '0px',
            opacity: isHovered ? 1 : 0,
            marginBottom: isHovered ? '20px' : '0px',
          }}
        >
          <p className="text-sm text-deep-400 leading-relaxed line-clamp-3">
            {species.description}
          </p>
        </div>

        {/* Footer: depth range + conservation badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-0.5">
                Depth
              </div>
              <div className="text-xs text-white/50 tabular-nums">
                {species.minDepth.toLocaleString()}–{species.maxDepth.toLocaleString()}m
              </div>
            </div>
            <div>
              <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-0.5">
                Size
              </div>
              <div className="text-xs text-white/50">
                {species.averageSize}
              </div>
            </div>
          </div>
          <span className={`${badge.className} text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wider`}>
            {badge.label}
          </span>
        </div>

        {/* Hover hint */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] tracking-[0.15em] uppercase text-deep-600 group-hover:text-deep-400 transition-colors">
            Explore species
          </span>
          <svg
            className="w-3 h-3 text-deep-600 group-hover:text-ocean-400 group-hover:translate-x-1 transition-all duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </button>
    </motion.div>
  );
}
