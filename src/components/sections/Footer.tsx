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


export function Footer({ footer }: { footer: FooterData }) {
  return (
    <footer className="foot">
      <div className="shell flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-widest">
          {footer.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
        <p className="foot__legal">{footer.legal}</p>
      </div>
    </footer>
  );
}
