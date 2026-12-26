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


export function Hero({ discord, hero, brand, logoUrl }: { discord: string; hero: HeroData; brand: BrandData; logoUrl: string }) {
  return (
    <section className="hero pt-20" id="home" aria-labelledby="hero-title">
      <div className="hero__grid grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="hero__stack">
          <Badge variant="outline" className="hero__kicker font-mono text-[0.66rem] uppercase tracking-widest">
            {hero.kicker}
          </Badge>

          <KineticTitle id="hero-title" lines={hero.titleLines} />

          <p className="hero__path">
            {brand.predecessor} <b aria-hidden="true">&rarr;</b> {brand.short}
            <span className="sr-only"> ({brand.predecessorLong} menjadi Hall Of Apes)</span>
          </p>

          <div className="hero__foot">
            <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={0}>
              <p className="lead">{hero.lead}</p>
            </BlurFade>
            <div className="hero__actions flex flex-wrap gap-3">
              <Button nativeButton={false} render={<a href={discord} />} size="lg">
                <DiscordGlyph />
                {hero.primaryCta}
              </Button>
              <Button variant="outline" nativeButton={false} render={<a href="#origin" />} size="lg">
                {hero.secondaryCta}
                <ArrowGlyph />
              </Button>
            </div>
          </div>
        </div>

        <figure className="hero__frame order-first md:order-none">
          <div className="hero__plate" aria-hidden="true">
            <img className="hero__logo" src={logoUrl} alt="Hall Of Apes logo" />
          </div>
          <figcaption className="hero__caption">
            <span>Hall Of Apes — Est. 2024</span>
            <span className="hero__caption-sub">The original mark, framed</span>
          </figcaption>
        </figure>
      </div>

      <Procession />
    </section>
  );
}
