'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Species } from '@/data/species';
import { X, ChevronDown, Ruler, Weight, MapPin, Fish, Skull, Heart, Brain, Sparkles, BookOpen } from 'lucide-react';

interface ScientificOverlayProps {
  species: Species | null;
  onClose: () => void;
}

function getConservationBadge(status: string): { className: string; label: string } {
  const s = status.toLowerCase();
  if (s.includes('critically')) return { className: 'badge-cr', label: 'Critically Endangered' };
  if (s.includes('endangered')) return { className: 'badge-en', label: 'Endangered' };
  if (s.includes('vulnerable')) return { className: 'badge-vu', label: 'Vulnerable' };
  if (s.includes('near')) return { className: 'badge-nt', label: 'Near Threatened' };
  if (s.includes('least')) return { className: 'badge-lc', label: 'Least Concern' };
  return { className: 'badge-ne', label: status };
}

/**
 * Full-screen scientific detail overlay for a selected species.
 * Slides in from the right with a cinematic animation.
 */
export default function ScientificOverlay({ species, onClose }: ScientificOverlayProps) {
  if (!species) return null;

  const badge = getConservationBadge(species.conservationStatus);

  const taxonomy = [
    { rank: 'Kingdom', value: species.kingdom },
    { rank: 'Phylum', value: species.phylum },
    { rank: 'Class', value: species.class },
    { rank: 'Order', value: species.order },
    { rank: 'Family', value: species.family },
    { rank: 'Genus', value: species.genus },
    { rank: 'Species', value: species.species },
  ];

  const infoSections = [
    { icon: MapPin, label: 'Habitat', content: species.habitat },
    { icon: Fish, label: 'Diet', content: species.diet },
    { icon: Skull, label: 'Predators', content: species.predators },
    { icon: Brain, label: 'Behavior', content: species.behavior },
    { icon: Heart, label: 'Reproduction', content: species.reproduction },
    { icon: Sparkles, label: 'Interesting Facts', content: species.interestingFacts },
  ];

  return (
    <AnimatePresence>
      {species && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed top-0 right-0 h-full z-50 w-full max-w-2xl overflow-y-auto glass-panel-strong"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
              aria-label="Close overlay"
            >
              <X className="w-4 h-4 text-white/60" />
            </button>

            <div className="p-8 md:p-12">
              {/* Header */}
              <div className="mb-10">
                <p className="text-[10px] tracking-[0.25em] uppercase text-ocean-400/60 mb-3">
                  Species Profile
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-white/95 mb-2">
                  {species.commonName}
                </h2>
                <p className="text-lg italic text-deep-400 font-light">
                  {species.scientificName}
                </p>

                {/* Conservation badge */}
                <div className="mt-4">
                  <span className={`${badge.className} text-xs px-3 py-1 rounded-full font-medium tracking-wider`}>
                    {badge.label}
                  </span>
                </div>
              </div>

              {/* Illustration */}
              <div className="relative w-full h-64 rounded-2xl border border-white/5 bg-deep-950/60 flex items-center justify-center p-6 mb-10 overflow-hidden shadow-inner group">
                <img
                  src={species.image}
                  alt={species.commonName}
                  className="object-contain w-full h-full filter drop-shadow-[0_8px_24px_rgba(8,145,178,0.3)] transition-transform duration-500 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-950/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Description */}
              <div className="mb-10">
                <p className="text-sm md:text-base text-deep-300 leading-relaxed font-light">
                  {species.description}
                </p>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <div className="glass-panel rounded-xl p-4 text-center">
                  <Ruler className="w-4 h-4 text-ocean-400/60 mx-auto mb-2" />
                  <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-1">Size</div>
                  <div className="text-xs text-white/70">{species.averageSize}</div>
                </div>
                <div className="glass-panel rounded-xl p-4 text-center">
                  <Weight className="w-4 h-4 text-ocean-400/60 mx-auto mb-2" />
                  <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-1">Weight</div>
                  <div className="text-xs text-white/70">{species.weight}</div>
                </div>
                <div className="glass-panel rounded-xl p-4 text-center">
                  <ChevronDown className="w-4 h-4 text-ocean-400/60 mx-auto mb-2" />
                  <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-1">Depth Range</div>
                  <div className="text-xs text-white/70">{species.minDepth}–{species.maxDepth}m</div>
                </div>
                <div className="glass-panel rounded-xl p-4 text-center">
                  <MapPin className="w-4 h-4 text-ocean-400/60 mx-auto mb-2" />
                  <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500 mb-1">Distribution</div>
                  <div className="text-xs text-white/70">Global</div>
                </div>
              </div>

              {/* Taxonomy */}
              <div className="mb-10">
                <h3 className="text-[10px] tracking-[0.25em] uppercase text-ocean-400/60 mb-4">
                  Taxonomy
                </h3>
                <div className="glass-panel rounded-xl overflow-hidden">
                  {taxonomy.map((t, i) => (
                    <div
                      key={t.rank}
                      className={`flex items-center justify-between px-5 py-3 ${
                        i < taxonomy.length - 1 ? 'border-b border-white/5' : ''
                      }`}
                    >
                      <span className="text-xs text-deep-500 tracking-wider uppercase">{t.rank}</span>
                      <span className={`text-sm ${t.rank === 'Species' ? 'italic' : ''} text-white/70`}>
                        {t.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed sections */}
              <div className="space-y-6 mb-10">
                {infoSections.map((section) => (
                  <div key={section.label}>
                    <div className="flex items-center gap-2 mb-2">
                      <section.icon className="w-3.5 h-3.5 text-ocean-400/50" />
                      <h3 className="text-[10px] tracking-[0.25em] uppercase text-ocean-400/60">
                        {section.label}
                      </h3>
                    </div>
                    <p className="text-sm text-deep-300 leading-relaxed font-light pl-5">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* References */}
              <div className="pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-ocean-400/50" />
                  <h3 className="text-[10px] tracking-[0.25em] uppercase text-ocean-400/60">
                    References
                  </h3>
                </div>
                <p className="text-xs text-deep-500 leading-relaxed font-light pl-5">
                  {species.references}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
