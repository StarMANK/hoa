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


export function Stat({ value, label, suffix, note, index }: StatData & { index: number }) {
  return (
    <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={index * 0.08}>
      <div className={`stat${index > 0 ? ' border-l border-white/18 pl-6' : ''}`}>
        <span className="display stat__value">
          <NumberTicker value={value} startValue={value > 1000 ? value : 0} decimalPlaces={0} delay={0} />
          {suffix}
        </span>
        <span className="stat__label">{label}</span>
        <span className="stat__note">{note}</span>
      </div>
    </BlurFade>
  );
}
