'use client';

import { useEffect, useState } from 'react';
import { HOME_SECTIONS, type SectionId } from '@/lib/sections';

/** The home page section in view: the last one whose top has passed the header. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('hero');

  useEffect(() => {
    function update() {
      let current: SectionId = 'hero';
      let currentTop = -Infinity;
      for (const { id } of HOME_SECTIONS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        // The lowest section above the line wins, whatever the list order.
        if (top !== undefined && top <= 150 && top > currentTop) {
          current = id;
          currentTop = top;
        }
      }
      setActive(current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return active;
}
