'use client';

import { motion } from 'framer-motion';

/**
 * Footer section at the very bottom of the ocean descent.
 * Styled like the Deep Sea footer with a sandy/cream gradient
 * that emerges from the dark abyss.
 *
 * Shows:
 * - Site name: "Where Light Ends"
 * - Author: "by FUNKY KHAN"
 * - Credit: "Inspired by Neal Agarwal"
 */
export default function OceanFooter() {
  return (
    <footer
      className="relative w-full"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 8%, #1a1510 20%, #2d2820 35%, #5c5448 50%, #a09882 65%, #c4b99a 78%, #d9ceb0 88%, #e8ddc0 95%, #efe4c8 100%)',
        paddingTop: '200px',
        paddingBottom: '80px',
      }}
    >
      {/* Wavy top edge to transition from dark ocean */}
      <div className="absolute top-0 left-0 w-full" style={{ lineHeight: 0, transform: 'translateY(-1px)' }}>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full"
          style={{ height: '80px', display: 'block' }}
        >
          <path
            d="M0,40 C180,10 360,60 540,35 C720,10 900,55 1080,30 C1260,5 1380,50 1440,35 L1440,80 L0,80 Z"
            fill="#1a1510"
          />
        </svg>
      </div>

      {/* Footer content */}
      <div className="flex flex-col items-center justify-center text-center px-6">
        {/* Site title */}
        <motion.h2
          className="font-serif text-4xl md:text-6xl font-light tracking-wide mb-4"
          style={{ color: 'rgba(30, 30, 40, 0.8)' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          Where Light Ends
        </motion.h2>

        {/* Author */}
        <motion.p
          className="text-base md:text-lg font-light mb-8"
          style={{ color: 'rgba(60, 55, 50, 0.7)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          by <span className="font-medium" style={{ color: 'rgba(40, 35, 30, 0.85)' }}>FUNKY KHAN</span>
        </motion.p>

        {/* Divider */}
        <motion.div
          className="w-16 h-px mx-auto mb-8"
          style={{ background: 'rgba(60, 55, 50, 0.3)' }}
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />

        {/* Credit line */}
        <motion.p
          className="text-sm font-light"
          style={{ color: 'rgba(80, 75, 65, 0.6)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Credit goes to{' '}
          <span className="font-medium" style={{ color: 'rgba(60, 55, 50, 0.8)' }}>
            Neal Agarwal
          </span>
        </motion.p>
      </div>
    </footer>
  );
}
