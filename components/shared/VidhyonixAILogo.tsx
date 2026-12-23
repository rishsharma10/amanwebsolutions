'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface VidhyonixAILogoProps {
  variant?: 'badge' | 'horizontal' | 'mono';
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function VidhyonixAILogo({
  variant = 'badge',
  size = 36,
  animated = false,
  className = '',
}: VidhyonixAILogoProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;

  const mark = (
    <span
      style={{ width: size, height: size }}
      className="relative inline-flex items-center justify-center rounded-full shrink-0"
    >
      {/* Ambient Muse-like breathing aura */}
      {shouldAnimate && (
        <motion.span
          animate={{
            scale: [1, 1.16, 1],
            opacity: [0.45, 0.8, 0.45],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -inset-1 rounded-full bg-gradient-to-tr from-brand-cyan/50 via-violet-500/50 to-teal-400/50 blur-md pointer-events-none"
        />
      )}

      {/* Subtle rotating gradient ring */}
      {shouldAnimate && (
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-brand-cyan via-violet-500 to-teal-300 pointer-events-none"
        >
          <span className="block w-full h-full rounded-full bg-slate-950" />
        </motion.span>
      )}

      {/* Core dark-glass orb + crisp animated Vidhyonix V-mark */}
      <span
        className={`relative w-full h-full rounded-full flex items-center justify-center overflow-hidden ${
          shouldAnimate
            ? 'bg-gradient-to-br from-slate-900 via-violet-950/90 to-teal-950/90 border border-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.28)]'
            : 'bg-gradient-to-br from-slate-900 via-violet-950 to-teal-900 border border-white/20 shadow-md'
        }`}
      >
        <motion.svg
          width={Math.round(size * 0.66)}
          height={Math.round(size * 0.66)}
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={shouldAnimate ? { y: [0, -1.8, 0] } : undefined}
          transition={
            shouldAnimate
              ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vOrbLeft" x1="20" y1="22" x2="52" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="vOrbRight" x1="46" y1="22" x2="76" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
          </defs>

          {/* Left converging bubble wing */}
          <path
            d="M22 28C22 24.6863 24.6863 22 28 22H36.5C39.1 22 41.4 23.6 42.3 26L49 44.5L43.4 58.2C41.9 61.9 36.6 61.7 35.3 57.9L22.5 30.2C22.17 29.5 22 28.76 22 28Z"
            fill="url(#vOrbLeft)"
          />
          {/* Right converging bubble wing */}
          <path
            d="M74 28C74 24.6863 71.3137 22 68 22H59.5C56.9 22 54.6 23.6 53.7 26L43.2 55.6C41.6 60.1 44.9 64.8 49.7 64.8H50C52.3 64.8 54.4 63.3 55.2 61.1L73.5 30.2C73.83 29.5 74 28.76 74 28Z"
            fill="url(#vOrbRight)"
          />
          {/* Twinkling AI spark */}
          <motion.path
            d="M48 13L50.3 18.7L56 21L50.3 23.3L48 29L45.7 23.3L40 21L45.7 18.7L48 13Z"
            fill="#67E8F9"
            animate={
              shouldAnimate
                ? { scale: [0.85, 1.2, 0.85], opacity: [0.75, 1, 0.75] }
                : undefined
            }
            transition={
              shouldAnimate
                ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                : undefined
            }
            style={{ transformOrigin: '48px 21px' }}
          />
        </motion.svg>
      </span>
    </span>
  );

  if (variant === 'badge' || variant === 'mono') {
    return <span className={`inline-flex items-center ${className}`}>{mark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <span className="font-heading font-extrabold text-white tracking-tight text-base">
        Vidhyonix{' '}
        <span className="bg-gradient-to-r from-brand-cyan via-violet-400 to-teal-300 bg-clip-text text-transparent">
          AI
        </span>
      </span>
    </span>
  );
}
