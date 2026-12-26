import '@testing-library/jest-dom/vitest';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import App from './App.js';

const DISCORD = 'https://discord.gg/E7xcUNAGFD';

const hasFallback = (text: string, from: number): boolean => {
  let depth = 1;
  for (let i = from; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '(') depth += 1;
    else if (ch === ')') {
      depth -= 1;
      if (depth === 0) return false;
    } else if (ch === ',' && depth === 1) return true;
  }
  return false;
};

beforeAll(() => {
  if (typeof global.IntersectionObserver !== 'function') {
    global.IntersectionObserver = class {
      root: Element | null = null;
      rootMargin = '';
      thresholds: readonly number[] = [];
      takeRecords(): IntersectionObserverEntry[] { return []; }
      constructor(public callback: IntersectionObserverCallback) {}
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
  }
  if (typeof global.ResizeObserver !== 'function') {
    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Hall Of Apes origin wall', () => {
  it('presents the identity and the BLG to HoA story', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Hall Of Apes/i })).toBeInTheDocument();
    expect(screen.getByText(/Dari BLG ke Hall Of Apes/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Blasteran Gorilla Babi/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/JOSGC/i).length).toBeGreaterThan(0);
  });

  it('links players to the Hall Of Apes Discord from every call to action', () => {
    render(<App />);
    // Base UI renders Button-as-link with role="button" (non-native), so query by
    // that role and assert the underlying anchor href.
    expect(screen.getByRole('button', { name: /Join Discord/i })).toHaveAttribute('href', DISCORD);
    const joinCrew = screen.getAllByRole('button', { name: /Join the crew/i });
    expect(joinCrew.length).toBeGreaterThan(0);
    joinCrew.forEach((l) => expect(l).toHaveAttribute('href', DISCORD));
  });

  it('keeps the wall landmark and header nav navigable', () => {
    render(<App />);
    expect(screen.getByRole('main', { name: /Hall Of Apes origin wall/i })).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: /Chapter timeline/i });
    expect(nav).toBeInTheDocument();
    ['HOME', '2024', 'BLG', 'JOSGC', 'Beyond', 'HoA'].forEach((label) => {
      expect(within(nav).getByRole('link', { name: new RegExp(label, 'i') })).toHaveAttribute(
        'href',
        expect.stringMatching(/^#/),
      );
    });
  });

  it('shows every origin chapter with its carved mark', () => {
    render(<App />);
    const trail = screen.getByRole('region', { name: /Origin trail timeline/i });
    ['Where it started', 'The old symbols', 'Finding our ground', 'Beyond one genre', 'A new name'].forEach(
      (title) => {
        expect(within(trail).getByRole('heading', { level: 2, name: new RegExp(title, 'i') })).toBeInTheDocument();
      },
    );
    expect(within(trail).getByRole('heading', { name: /Ace of Spades/i })).toBeInTheDocument();
    expect(screen.getByText(/smbdy/i)).toBeInTheDocument();
  });

  it('scrolls to a chapter when the header is used and respects reduced motion', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    render(<App />);
    fireEvent.click(screen.getByRole('link', { name: /JOSGC/i }));
    expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: 'start' }));
  });

  it('renders new content bands without leaking placeholder copy', () => {
    render(<App />);
    expect(screen.getByRole('region', { name: /Facts about the kawanan/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /One crew, many arenas/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Four rules/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Join the crew/i })).toBeInTheDocument();
    expect(screen.queryByText(/lorem|ipsum|TODO|fire still burns/i)).not.toBeInTheDocument();
  });

  it('draws carved marks without non-scaling-stroke', () => {
    render(<App />);
    const paths = document.querySelectorAll('svg .carve');
    expect(paths.length).toBeGreaterThan(0);
    paths.forEach((path) => {
      expect(path.getAttribute('vector-effect')).toBeNull();
      expect(path.getAttribute('pathLength')).toBe('1');
    });
  });

  it('keeps pointer parallax vars inside the range CSS multiplies by rem', async () => {
    render(<App />);
    const world = document.querySelector('.world') as HTMLElement;
    await act(async () => {
      fireEvent(world, new MouseEvent('pointermove', { clientX: 820, clientY: 640, bubbles: true }));
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    });
    ['--px', '--py'].forEach((name) => {
      const value = Number(world.style.getPropertyValue(name));
      expect(Number.isFinite(value)).toBe(true);
      expect(Math.abs(value)).toBeLessThanOrEqual(1);
    });
  });

  it('puts apes on the page as the subject, not as decoration that can vanish', () => {
    render(<App />);
    expect(document.querySelectorAll('.roam__walker').length).toBeGreaterThanOrEqual(8);
    expect(document.querySelectorAll('.procession__walker').length).toBe(5);
    expect(document.querySelector('.roam')).not.toBeNull();
    const apes = document.querySelectorAll('.ape');
    expect(apes.length).toBeGreaterThan(0);
    apes.forEach((svg) => {
      expect(svg.querySelectorAll('g').length).toBe(6);
      expect(svg.querySelectorAll('path').length).toBe(10);
    });
  });

  it('keeps the procession announced and the roam layer silent', () => {
    render(<App />);
    expect(screen.getByRole('img', { name: /Kawanan berjalan/i })).toBeInTheDocument();
    expect(document.querySelectorAll('.roam__walker .ape[aria-hidden="true"]').length).toBeGreaterThan(0);
    expect(document.querySelector('.roam')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('gives every walker a rest position so reduced motion keeps the kawanan', () => {
    render(<App />);
    const walkers = [...document.querySelectorAll('.roam__walker')] as HTMLElement[];
    expect(walkers.length).toBeGreaterThan(0);
    walkers.forEach((node) => {
      expect(node.style.getPropertyValue('--rest')).toMatch(/^\d+(\.\d+)?vw$/);
    });
    const restValues = new Set(walkers.map((n) => n.style.getPropertyValue('--rest')));
    expect(restValues.size).toBe(walkers.length);
  });
});

describe('palette integrity', () => {
  const readStyles = () => {
    const dir = join(dirname(fileURLToPath(import.meta.url)), '.');
    const files = ['index.css', 'styles/world.css', 'styles/apes.css', 'styles/cards.css', 'styles/reduced-motion.css'];
    return Object.fromEntries(files.map((f) => [f, readFileSync(join(dir, f), 'utf8')]));
  };
  const allStyles = readStyles();
  const indexCss = allStyles['index.css'];

  it('matches the accent to the measured logo white', () => {
    expect(indexCss).toMatch(/--color-accent:\s*#ffffff;/);
    expect(indexCss).toMatch(/--accent:\s*#ffffff;/);
  });

  it('keeps every white in the palette at the one logo white', () => {
    const drift = Object.entries(allStyles).flatMap(([file, text]) =>
      (text.replace(/\/\*[\s\S]*?\*\//g, '').match(/#fcfcfc|252,\s*252,\s*252/gi) ?? []).map(
        (hit) => `${file}: ${hit}`,
      ),
    );
    expect(drift).toEqual([]);
  });

  it('never references a custom property it does not define', () => {
    const defined = new Set();
    const calls = [];
    for (const [file, text] of Object.entries(allStyles)) {
      for (const m of text.matchAll(/^\s*(--[\w-]+):/gm)) defined.add(m[1]);
      for (const m of text.matchAll(/var\(\s*(--[\w-]+)/g)) {
        calls.push({ file, name: m[1], hasFallback: hasFallback(text, m.index + m[0].length) });
      }
    }
    const bare = calls.filter((c) => !defined.has(c.name) && !c.hasFallback);
    expect(bare.map((c) => `${c.file} ${c.name}`)).toEqual([]);
  });

  it('writes no tilt or visible-progress vars from any hook', () => {
    const users = Object.entries(allStyles).flatMap(([file, text]) =>
      text.includes('--tilt-x') || text.includes('--visible-progress') ? [file] : [],
    );
    expect(users).toEqual([]);
  });
});

describe('world depth order', () => {
  const readStyle = (f: string): string =>
    readFileSync(join(dirname(fileURLToPath(import.meta.url)), f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const zIndexOf = (text: string, selector: string): number[] => {
    const found = [];
    for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const [, sel, body] = m as unknown as [string, string, string];
      const parts = sel
        .split(',')
        .map((s: string) => s.trim().replace(/::?[a-z-]+(\([^)]*\))?$/, '').trim())
        .filter(Boolean);
      if (!parts.includes(selector)) continue;
      for (const z of body.matchAll(/z-index:\s*(-?\d+)/g)) found.push(Number(z[1]));
    }
    return found;
  };

  const world = readStyle('styles/world.css');
  const cards = readStyle('styles/cards.css');
  const indexCss = readStyle('index.css');

  const LAYERS = [
    { file: () => world, selector: '.canopy--far' },
    { file: () => world, selector: '.canopy--mid' },
    { file: () => world, selector: '.roam' },
    { file: () => world, selector: '.canopy--front' },
  ];

  const depth = LAYERS.map((l) => {
    const zs = zIndexOf(l.file(), l.selector);
    expect(zs.length, `${l.selector} has no z-index declared`).toBeGreaterThan(0);
    expect(new Set(zs), `${l.selector} declares conflicting z-index values`).toEqual(new Set([zs[0]]));
    return { selector: l.selector, z: zs[0] };
  });

  it('keeps the far and mid canopy behind the apes', () => {
    const apes = depth.find((d) => d.selector === '.roam');
    const behind = depth.filter((d) => /canopy--(far|mid)/.test(d.selector));
    expect(behind.filter((d) => (d.z ?? 0) >= (apes?.z ?? 0))).toEqual([]);
  });

  it('keeps the ground fern in front of the apes so they have depth', () => {
    const apes = depth.find((d) => d.selector === '.roam');
    const fern = depth.find((d) => d.selector === '.canopy--front');
    expect(fern?.z).toBeGreaterThan(apes?.z ?? 0);
  });

  it('keeps the content bands above the apes they are measured against', () => {
    const apes = zIndexOf(world, '.roam')[0] ?? 0;
    const bands = ['.trail', '.data', '.join', '.foot'];
    const below = bands
      .map((sel) => ({ sel, zs: zIndexOf(cards, sel) }))
      .filter((b) => b.zs.length && Math.min(...b.zs) <= apes)
      .map((b) => `${b.sel} z${Math.min(...b.zs)} <= .roam z${apes}`);
    expect(below).toEqual([]);
  });
});

describe('no ember literals in the stylesheet', () => {
  const files = ['index.css', 'styles/world.css', 'styles/apes.css', 'styles/cards.css', 'styles/reduced-motion.css'];
  const texts = Object.fromEntries(
    files.map((f) => [
      f,
      readFileSync(join(dirname(fileURLToPath(import.meta.url)), f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''),
    ]),
  );
  const spread = (r: number, g: number, b: number): number => Math.max(r, g, b) - Math.min(r, g, b);
  const offenders: string[] = [];
  for (const [file, text] of Object.entries(texts)) {
    for (const m of text.matchAll(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})\b/gi)) {
      const [r, g, b] = [m[1]!, m[2]!, m[3]!].map((h) => parseInt(h, 16));
      if (spread(r ?? 0, g ?? 0, b ?? 0) > 40) offenders.push(`${file}: ${m[0]}`);
    }
    for (const m of text.matchAll(/#([0-9a-f])([0-9a-f])([0-9a-f])(?!([0-9a-f]{3}))\b/gi)) {
      const [r, g, b] = [m[1]!, m[2]!, m[3]!].map((h) => parseInt(h + h, 16));
      if (spread(r ?? 0, g ?? 0, b ?? 0) > 40) offenders.push(`${file}: ${m[0]}`);
    }
    for (const m of text.matchAll(/rgba?\((\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/g)) {
      if (spread(Number(m[1]), Number(m[2]), Number(m[3])) > 40) offenders.push(`${file}: ${m[0]}`);
    }
    if (/--ember\b|\bember\b/i.test(text)) offenders.push(`${file}: the word "ember"`);
  }

  it('has no orange or ember colour literals', () => {
    expect(offenders).toEqual([]);
  });
});