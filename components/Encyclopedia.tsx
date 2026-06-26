'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Species } from '@/data/species';
import { OCEAN_ZONES } from '@/data/zones';
import { X, Search, BookOpen, Filter } from 'lucide-react';

interface EncyclopediaProps {
  species: Species[];
  isOpen: boolean;
  onClose: () => void;
  onSelectSpecies: (species: Species) => void;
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

function getZoneForSpecies(s: Species): string {
  const mid = (s.minDepth + s.maxDepth) / 2;
  for (const z of OCEAN_ZONES) {
    if (mid >= z.minDepth && mid < z.maxDepth) return z.id;
  }
  return 'hadalpelagic';
}

/**
 * Full-screen encyclopedia modal with search and zone filtering.
 */
export default function Encyclopedia({ species, isOpen, onClose, onSelectSpecies }: EncyclopediaProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const filteredSpecies = useMemo(() => {
    return species.filter((s) => {
      const matchesSearch =
        !searchQuery ||
        s.commonName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.scientificName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesZone = !activeZone || getZoneForSpecies(s) === activeZone;

      return matchesSearch && matchesZone;
    });
  }, [species, searchQuery, activeZone]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-4 md:inset-8 lg:inset-12 z-50 glass-panel-strong rounded-2xl overflow-hidden flex flex-col"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/5">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-ocean-400/60" />
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-light text-white/90">
                    Marine Encyclopedia
                  </h2>
                  <p className="text-xs text-deep-500 mt-0.5">
                    {filteredSpecies.length} species documented
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400"
                aria-label="Close encyclopedia"
              >
                <X className="w-4 h-4 text-white/60" />
              </button>
            </div>

            {/* Search & Filters */}
            <div className="p-6 md:px-8 border-b border-white/5 space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-deep-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by common or scientific name..."
                  className="w-full pl-11 pr-4 py-3 bg-white/5 rounded-xl text-sm text-white/80 placeholder:text-deep-600 border border-white/5 focus:border-ocean-400/30 focus:outline-none focus:ring-1 focus:ring-ocean-400/20 transition-all"
                />
              </div>

              {/* Zone filters */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-3.5 h-3.5 text-deep-500 mr-1" />
                <button
                  onClick={() => setActiveZone(null)}
                  className={`text-[10px] px-3 py-1.5 rounded-full tracking-wider uppercase transition-colors ${
                    !activeZone
                      ? 'bg-ocean-500/20 text-ocean-300 border border-ocean-400/30'
                      : 'bg-white/5 text-deep-500 border border-white/5 hover:bg-white/10'
                  }`}
                >
                  All Zones
                </button>
                {OCEAN_ZONES.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setActiveZone(zone.id === activeZone ? null : zone.id)}
                    className={`text-[10px] px-3 py-1.5 rounded-full tracking-wider uppercase transition-colors ${
                      activeZone === zone.id
                        ? 'bg-ocean-500/20 text-ocean-300 border border-ocean-400/30'
                        : 'bg-white/5 text-deep-500 border border-white/5 hover:bg-white/10'
                    }`}
                  >
                    {zone.name.replace('The ', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Species Grid */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {filteredSpecies.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-deep-600">
                  <Search className="w-8 h-8 mb-3 opacity-30" />
                  <p className="text-sm">No species found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSpecies.map((s, i) => {
                    const badge = getConservationBadge(s.conservationStatus);
                    return (
                      <motion.button
                        key={s.id}
                        onClick={() => {
                          onClose();
                          onSelectSpecies(s);
                        }}
                        className="glass-panel rounded-xl p-4 text-left group hover:bg-white/[0.03] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400/50 flex gap-4 items-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03, duration: 0.4 }}
                      >
                        {/* Image Thumbnail */}
                        <div className="w-16 h-16 rounded-lg bg-deep-950/40 border border-white/5 flex items-center justify-center p-1.5 flex-shrink-0 group-hover:border-ocean-500/20 transition-colors">
                          <img
                            src={s.image}
                            alt={s.commonName}
                            className="object-contain w-full h-full filter drop-shadow-[0_2px_6px_rgba(8,145,178,0.2)]"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="font-serif text-sm font-light text-white/85 group-hover:text-ocean-300 transition-colors truncate">
                              {s.commonName}
                            </h3>
                            <span className={`${badge.className} text-[8px] px-1.5 py-0.5 rounded-full font-medium tracking-wider flex-shrink-0`}>
                              {badge.label}
                            </span>
                          </div>
                          <p className="text-[11px] italic text-deep-400 mb-2 truncate">
                            {s.scientificName}
                          </p>
                          <div className="flex items-center gap-2 text-[9px] text-deep-500">
                            <span>{s.minDepth}–{s.maxDepth}m</span>
                            <span>·</span>
                            <span className="truncate">{s.averageSize}</span>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
