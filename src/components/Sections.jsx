import { Crosshair, Flag, Music, Tent, Users } from 'lucide-react';
import { useReducedMotion } from '../hooks/useMotion.js';
import {
  genres,
  manifesto,
  marqueeWords,
  marqueeWordsAlt,
  rules,
  stats,
  symbols,
} from '../data/content.js';
import { ArrowGlyph, DiscordGlyph, Glyph, PrimitiveArt } from './Marks.jsx';
import { Procession } from './Apes.jsx';
import { HollowWords, KineticTitle } from './World.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid.jsx';
import { BlurFade } from '@/components/ui/blur-fade.jsx';
import { Button } from '@/components/ui/button.jsx';
import { MagicCard } from '@/components/ui/magic-card.jsx';
import { Marquee } from '@/components/ui/marquee.jsx';
import { NumberTicker } from '@/components/ui/number-ticker.jsx';
import { TextReveal } from '@/components/ui/text-reveal.jsx';

const genreIcons = {
  squad: Crosshair,
  survival: Tent,
  racing: Flag,
  coop: Users,
  party: Music,
};

export function Header({ items, active, onNavigate }) {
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

export function Hero({ discord, hero, brand, logoUrl }) {
  return (
    <section className="hero pt-20" id="home" aria-labelledby="hero-title">
      <div className="hero__plate" aria-hidden="true">
        <img className="hero__logo" src={logoUrl} alt="Hall Of Apes logo" />
      </div>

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

      <Procession />
    </section>
  );
}

export function MarqueeBand() {
  return (
    <div className="relative z-[3] overflow-hidden bg-[#030405] py-6" aria-hidden="true">
      <Marquee reverse={false} repeat={4} pauseOnHover style={{ '--duration': '32s' }} className="py-2">
        {marqueeWords.map((word) => (
          <span key={word} className="display px-6 text-4xl text-white md:text-6xl">
            {word} /
          </span>
        ))}
      </Marquee>
      <Marquee reverse repeat={4} pauseOnHover style={{ '--duration': '40s' }} className="py-2">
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

export function Manifesto() {
  const reduced = useReducedMotion();
  return (
    <section id="manifesto" aria-label="Manifesto" className="relative z-[2]">
      {reduced ? (
        <p className="shell max-w-4xl py-24 text-2xl font-bold leading-snug text-white md:text-4xl">
          {manifesto}
        </p>
      ) : (
        <TextReveal>{manifesto}</TextReveal>
      )}
    </section>
  );
}

export function Trail({ sections }) {
  return (
    <section className="trail" id="trail" aria-label="Origin trail timeline">
      <div className="shell trail__inner">
        {sections.map((chapter, index) => (
          <Chapter key={chapter.id} chapter={chapter} flipped={index % 2 === 1} index={index} />
        ))}
      </div>
    </section>
  );
}

function Chapter({ chapter, flipped, index }) {
  return (
    <article
      className={`chapter${flipped ? ' chapter--flip' : ''}`}
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="display chapter__year" aria-hidden="true">
        {chapter.year}
      </div>

      <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={index * 0.08}>
        <div className="chapter__copy bg-[rgba(3,4,5,0.22)]">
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

      <div className="chapter__mark">
        <PrimitiveArt type={chapter.art} />
      </div>
    </article>
  );
}

function SymbolGrid() {
  return (
    <div className="chapter__glyphs grid gap-3 md:grid-cols-3">
      {symbols.map((symbol) => (
        <MagicCard key={symbol.id} className="rounded-xl p-4">
          <Glyph name={symbol.icon} />
          <h3 className="font-bold">{symbol.name}</h3>
          <p className="text-sm text-white/66">{symbol.text}</p>
        </MagicCard>
      ))}
    </div>
  );
}

export function DataBand() {
  return (
    <section className="data" aria-label="Facts about the kawanan">
      <div className="shell data__grid">
        {stats.map((stat, index) => (
          <Stat key={stat.label} {...stat} index={index} />
        ))}
      </div>
    </section>
  );
}

function Stat({ value, label, suffix, note, index }) {
  return (
    <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={index * 0.08}>
      <div className="stat">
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
              className={genre.name === 'Squad & Milsim' ? 'col-span-1 md:col-span-2 md:row-span-2' : ''}
            >
              <BentoCard
                name={genre.name}
                description={genre.note}
                Icon={genreIcons[genre.icon]}
                href="#join"
                cta="Join the squad"
                background={
                  <div
                    aria-hidden="true"
                    className="flex h-full items-end p-6"
                    style={{ '--intensity': genre.intensity / 100 }}
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-white/10">
                      <div className="absolute inset-x-0 bottom-0 bg-white" style={{ height: `calc(var(--intensity) * 100%)` }} />
                    </div>
                  </div>
                }
                className={genre.name === 'Squad & Milsim' ? 'col-span-1 md:col-span-2 md:row-span-2' : ''}
              />
            </BlurFade>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}

export function Rules() {
  return (
    <section className="relative z-[2] bg-[rgba(3,4,5,0.22)] px-4 py-16 md:py-24" id="rules" aria-labelledby="rules-title">
      <div className="shell">
        <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px">
          <Badge variant="outline" className="font-mono text-[0.66rem] uppercase tracking-widest">
            Kode kawanan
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

export function Join({ join, discord }) {
  return (
    <section className="join" id="join" aria-labelledby="join-title">
      <div className="shell grid items-center gap-8 py-16 md:grid-cols-2 md:py-24">
        <div>
          <Badge variant="outline" className="font-mono text-[0.66rem] uppercase tracking-widest">
            {join.kicker}
          </Badge>
          <h2 className="display join__title mt-4" id="join-title">
            <HollowWords text={join.title} hollowWords={['crew']} />
          </h2>
        </div>

        <BlurFade inView inViewMargin="-80px" duration={0.6} offset={24} blur="6px" delay={0.16}>
          <div className="join__card bg-[rgba(3,4,5,0.22)]">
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

export function Footer({ footer }) {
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