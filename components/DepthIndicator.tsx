'use client';

import { useMemo } from 'react';
import {
  getZoneForDepth,
  getPressureAtm,
  getTemperature,
  MAX_DEPTH,
  DEPTH_MARKERS,
} from '@/data/zones';

interface DepthIndicatorProps {
  currentDepth: number; // Depth in meters
}

/**
 * Fixed left-side depth HUD displaying:
 * - Current depth in meters
 * - Current ocean zone
 * - Water pressure
 * - Temperature
 * - Vertical depth scale with markers
 */
export default function DepthIndicator({ currentDepth }: DepthIndicatorProps) {
  const zone = useMemo(() => getZoneForDepth(currentDepth), [currentDepth]);
  const pressure = useMemo(() => getPressureAtm(currentDepth), [currentDepth]);
  const temperature = useMemo(() => getTemperature(currentDepth), [currentDepth]);
  const progress = Math.min(currentDepth / MAX_DEPTH, 1);

  return (
    <div
      className="fixed left-0 top-0 h-full z-40 flex flex-col items-start pointer-events-none select-none"
      style={{ width: '80px' }}
    >
      {/* Current depth readout */}
      <div className="absolute top-6 left-4 pointer-events-auto">
        <div className="depth-indicator text-xs font-medium tracking-widest uppercase text-ocean-400/60 mb-1">
          Depth
        </div>
        <div className="depth-indicator text-2xl font-light text-white/90 tabular-nums">
          {Math.round(currentDepth)}
          <span className="text-xs text-white/40 ml-0.5">m</span>
        </div>
      </div>

      {/* Zone name */}
      <div className="absolute top-24 left-4 pointer-events-auto">
        <div className="text-[10px] tracking-[0.2em] uppercase text-ocean-400/40 mb-0.5">
          {zone.subtitle}
        </div>
        <div className="text-xs font-light text-white/50 font-serif italic">
          {zone.name}
        </div>
      </div>

      {/* Stats */}
      <div className="absolute top-44 left-4 space-y-3 pointer-events-auto">
        {/* Pressure */}
        <div>
          <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500">
            Pressure
          </div>
          <div className="text-xs text-white/60 tabular-nums depth-indicator">
            {pressure.toFixed(0)} <span className="text-white/30">atm</span>
          </div>
        </div>
        {/* Temperature */}
        <div>
          <div className="text-[9px] tracking-[0.15em] uppercase text-deep-500">
            Temp
          </div>
          <div className="text-xs text-white/60 tabular-nums depth-indicator">
            {temperature.toFixed(1)}<span className="text-white/30">°C</span>
          </div>
        </div>
      </div>

      {/* Vertical depth bar */}
      <div className="absolute right-2 top-6 bottom-6 w-px bg-white/5 flex flex-col justify-between">
        {/* Progress fill */}
        <div
          className="absolute top-0 left-0 w-full bg-ocean-500/30 transition-all duration-300 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
        {/* Current depth cursor */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-ocean-400 shadow-lg transition-all duration-300 ease-out"
          style={{
            top: `${progress * 100}%`,
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.5)',
          }}
        />
        {/* Depth markers */}
        {DEPTH_MARKERS.map((marker) => {
          const markerProgress = marker / MAX_DEPTH;
          return (
            <div
              key={marker}
              className="absolute left-0 -translate-x-3 flex items-center"
              style={{ top: `${markerProgress * 100}%` }}
            >
              <span className="text-[8px] text-white/20 tabular-nums depth-indicator whitespace-nowrap">
                {marker >= 1000 ? `${marker / 1000}k` : marker}
              </span>
              <div className="w-2 h-px bg-white/10 ml-0.5" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
