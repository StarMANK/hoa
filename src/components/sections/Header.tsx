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


export function Header({ items, active, onNavigate }: { items: NavItem[]; active: string; onNavigate: (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => void }) {
  return (
    <header className="header fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#060809]/70 backdrop-blur">
      <div className="shell flex h-16 items-center gap-6">
        <span className="display text-xl text-white">HoA</span>
        <nav aria-label="Chapter timeline" className="min-w-0 flex-1">
          <div className="flex gap-5 overflow-x-auto whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-widest">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'text-white' : 'text-white/60 hover:text-white'}
                aria-current={active === item.id ? 'page' : undefined}
                onClick={(event) => onNavigate(event, item.id)}
              >
                {item.nav}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
