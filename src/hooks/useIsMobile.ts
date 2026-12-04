'use client';

import { useState, useEffect } from 'react';

/**
 * Hook to detect if the current viewport is mobile (below lg breakpoint: 1024px)
 * Uses CSS media query to match Tailwind's lg breakpoint
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(true); // Default to true for SSR safety

  useEffect(() => {
    const checkMobile = () => {
      // lg breakpoint is 1024px in Tailwind
      setIsMobile(window.innerWidth < 1024);
    };

    // Initial check
    checkMobile();

    // Listen for resize
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}