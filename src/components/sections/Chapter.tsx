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


import { SymbolGrid } from './SymbolGrid.js';

export function Chapter({ chapter, index }: { chapter: ChapterData; index: number }) {
  return (
    <article
      className="chapter grid gap-8 md:grid-cols-[minmax(0,9rem)_1fr_minmax(0,20rem)] md:items-center"
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="chapter__plaque">
        <span className="chapter__plaque-num">{chapter.number}</span>
        <span className="display chapter__year" aria-hidden="true">{chapter.year}</span>
        <span className="chapter__plaque-kicker">{chapter.kicker}</span>
      </div>

      <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={index * 0.08}>
        <div className="chapter__copy">
          <p className="chapter__index">
            {chapter.number} / {chapter.kicker}
          </p>
          <h2 className="display chapter__title" id={`${chapter.id}-title`}>
            {chapter.title}
          </h2>
          <p className="chapter__body">{chapter.body}</p>
          <ul className="marks">
            {chapter.marks.map((mark) => (
              <li key={mark}>{mark}</li>
            ))}
          </ul>
          {chapter.art === 'glyphs' ? <SymbolGrid /> : null}
        </div>
      </BlurFade>

      <figure className="chapter__frame">
        <div className="chapter__mark">
          <PrimitiveArt type={chapter.art} />
        </div>
        <figcaption className="chapter__frame-caption">
          <span>{chapter.kicker}</span>
          <span className="chapter__frame-caption-sub">Exhibit {chapter.number}</span>
        </figcaption>
      </figure>
    </article>
  );
}
