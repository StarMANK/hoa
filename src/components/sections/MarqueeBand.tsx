import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { Crosshair, Flag, Music, Tent, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useMotion.js';
import {
  genres,
  manifesto,
  marqueeWords,
  marqueeWordsAlt,
  rules,
  stats,
  symbols,
} from '../../data/content.js';
import type { Chapter as ChapterData, Genre, Stat as StatData } from '../../data/content.js';
import type { BrandData, FooterData, HeroData, JoinData, NavItem } from '../../types.js';
import { ArrowGlyph, DiscordGlyph, Glyph, PrimitiveArt } from '../Marks.js';
import { Procession } from '../Apes.js';
import { HollowWords, KineticTitle } from '../World.js';
import { Badge } from '@/components/ui/badge.js';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid.js';
import { BlurFade } from '@/components/ui/blur-fade.js';
import { Button } from '@/components/ui/button.js';
import { MagicCard } from '@/components/ui/magic-card.js';
import { Marquee } from '@/components/ui/marquee.js';
import { NumberTicker } from '@/components/ui/number-ticker.js';
import { TextReveal } from '@/components/ui/text-reveal.js';


export function MarqueeBand() {
  return (
    <div className="relative z-[3] overflow-hidden bg-[#030405] py-6" aria-hidden="true">
      <Marquee reverse={false} repeat={4} pauseOnHover style={{ '--duration': '32s' } as CSSProperties} className="py-2">
        {marqueeWords.map((word) => (
          <span key={word} className="display px-6 text-4xl text-white md:text-6xl">
            {word} /
          </span>
        ))}
      </Marquee>
      <Marquee reverse repeat={4} pauseOnHover style={{ '--duration': '40s' } as CSSProperties} className="py-2">
        {marqueeWordsAlt.map((word) => (
          <span
            key={word}
            className="display px-6 text-4xl text-transparent md:text-6xl"
            style={{ WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.55)' }}
          >
            {word} /
          </span>
        ))}
      </Marquee>
    </div>
  );
}
