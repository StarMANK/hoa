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


const genreIcons: Record<Genre['icon'], LucideIcon> = {
  squad: Crosshair,
  survival: Tent,
  racing: Flag,
  coop: Users,
  party: Music,
};

export function Genres() {
  return (
    <section className="relative z-[2] px-4 py-16 md:py-24" id="genres" aria-labelledby="genres-title">
      <div className="shell">
        <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px">
          <Badge variant="outline" className="font-mono text-[0.66rem] uppercase tracking-widest">
            Beyond one genre
          </Badge>
          <h2 className="display h2 mt-4 text-white" id="genres-title">
            One crew, many arenas
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            Kawanan ini mulai dari milsim, tapi tidak berhenti di sana. Ini arena yang sudah dan masih kami
            mainkan bersama.
          </p>
        </BlurFade>

        <BentoGrid className="mt-10">
          {genres.map((genre) => (
            <BlurFade
              key={genre.name}
              inView
              inViewMargin="-80px"
              duration={0.6}
              offset={24}
              blur="6px"
              delay={0.08}
              className={genre.name === 'Squad & Milsim' ? 'col-span-1 h-full md:col-span-2 md:row-span-2' : 'h-full'}
            >
              <BentoCard
                name={genre.name}
                description={genre.note}
                Icon={genreIcons[genre.icon]}
                href="#join"
                cta="Join the squad"
                meta={`Intensity — ${genre.intensity}%`}
                barClass={genre.name === 'Squad & Milsim' ? 'h-[62%]' : undefined}
                background={
                  <div
                    aria-hidden="true"
                    className={genre.name === 'Squad & Milsim' ? 'flex h-full items-end px-5 pb-3 pt-4' : 'flex h-full items-end px-5 pb-3 pt-4'}
                    style={{ '--intensity': genre.intensity / 100 } as CSSProperties}
                  >
                    <div className="relative h-full w-full overflow-hidden bg-white/10">
                      <div className="absolute inset-x-0 bottom-0 bg-white" style={{ height: `calc(var(--intensity) * 100%)` }} />
                    </div>
                  </div>
                }
                className={genre.name === 'Squad & Milsim' ? 'col-span-1 h-full md:col-span-2 md:row-span-2' : 'h-full'}
              />
            </BlurFade>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
