import { useCallback, useEffect, useMemo, useState, type MouseEvent as ReactMouseEvent } from 'react';
import logoUrl from './assets/hero-logo.png';
import type { NavItem } from './types.js';
import {
  brand,
  chapters,
  discordUrl,
  footer,
  hero,
  join,
} from './data/content.js';
import {
  useActiveSection,
  usePointerVars,
  useReducedMotion,
  useScrollGlow,
} from './hooks/useMotion.js';
import { ForegroundFronds, WorldLayers } from './components/World.js';
import { ScrollProgress } from '@/components/ui/scroll-progress.js';
import { DataBand } from './components/sections/DataBand.js';
import { Footer } from './components/sections/Footer.js';
import { Genres } from './components/sections/Genres.js';
import { Header } from './components/sections/Header.js';
import { Hero } from './components/sections/Hero.js';
import { Join } from './components/sections/Join.js';
import { Manifesto } from './components/sections/Manifesto.js';
import { MarqueeBand } from './components/sections/MarqueeBand.js';
import { Rules } from './components/sections/Rules.js';
import { Trail } from './components/sections/Trail.js';

const navItems: NavItem[] = [{ id: 'home', nav: 'HOME' }, ...chapters.map((c) => ({ id: c.id, nav: c.nav }))];

export default function App() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string>('home');
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);

  const scrollRef = useScrollGlow(reduced);
  const { ref: pointerRef, bind } = usePointerVars({ reduced });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    const timer = setTimeout(() => {
      if (!navigator.userAgent.includes('jsdom')) window.scrollTo(0, 0);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const observed = useActiveSection(sectionIds);

  useEffect(() => {
    if (observed) setActive(observed);
  }, [observed]);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      scrollRef(node);
      pointerRef(node);
    },
    [scrollRef, pointerRef],
  );

  function handleNavClick(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setActive(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  return (
    <main
      className="world"
      ref={setRefs}
      aria-label="Hall Of Apes origin wall"
      onPointerMove={bind.onPointerMove}
      onPointerLeave={bind.onPointerLeave}
    >
      <ScrollProgress />
      <a className="sr-only" href="#trail">
        Lewati ke origin trail
      </a>

      <WorldLayers />
      <div className="cursor-flare" aria-hidden="true" />

      <Header items={navItems} active={active} onNavigate={handleNavClick} />

      <Hero discord={discordUrl} hero={hero} brand={brand} logoUrl={logoUrl} />
      <MarqueeBand />
      <Manifesto />
      <Trail sections={chapters} />
      <DataBand />
      <Genres />
      <Rules />
      <Join join={join} discord={discordUrl} />
      <Footer footer={footer} />

      <ForegroundFronds />

      <p className="sr-only">
        Hall Of Apes dulunya BLG, {brand.predecessorLong}. Simbol lama: gorilla,
        babi, segitiga, dan ace of spades. Markas di Discord.
      </p>
    </main>
  );
}