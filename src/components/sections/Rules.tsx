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


export function Rules() {
  return (
    <section className="relative z-[2] bg-[rgba(3,4,5,0.22)] px-4 py-16 md:py-24" id="rules" aria-labelledby="rules-title">
      <div className="shell">
        <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px">
          <Badge variant="outline" className="font-mono text-[0.66rem] uppercase tracking-widest">
            House rules
          </Badge>
          <h2 className="display h2 mt-4 text-white" id="rules-title">
            Four rules
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            Bukan tata tertib panjang. Empat hal ini yang menjaga kawanan tetap jalan.
          </p>
        </BlurFade>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {rules.map((rule, index) => (
            <BlurFade
              key={rule.id}
              inView
              inViewMargin="-80px"
              duration={0.6}
              offset={24}
              blur="6px"
              delay={index * 0.08}
            >
              <MagicCard className="rounded-xl p-6">
                <span className="font-mono text-xs tracking-widest text-white">0{index + 1}</span>
                <h3 className="display mt-3 text-2xl text-white">{rule.title}</h3>
                <p className="mt-2 text-white/86">{rule.body}</p>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
