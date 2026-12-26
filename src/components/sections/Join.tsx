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


export function Join({ join, discord }: { join: JoinData; discord: string }) {
  return (
    <section className="join" id="join" aria-labelledby="join-title">
      <div className="shell grid items-center gap-8 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <div>
          <Badge variant="outline" className="font-mono text-[0.66rem] uppercase tracking-widest">
            {join.kicker}
          </Badge>
          <h2 className="display join__title mt-4" id="join-title">
            <HollowWords text={join.title} hollowWords={['crew']} />
          </h2>
        </div>

        <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={0.16}>
          <div className="join__card">
            <p className="join__ticket font-mono text-[0.66rem] uppercase tracking-widest text-white/55">
              Admission — one crew, no charge
            </p>
            <p className="body-copy join__body">{join.body}</p>
            <div>
              <Button nativeButton={false} render={<a href={discord} />} size="lg">
                <DiscordGlyph />
                {join.cta}
              </Button>
            </div>
            <div className="join__meta">
              <span>Discord — markas utama</span>
              <span>Lintas genre</span>
              <span>Hadir, boleh tertawa</span>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
