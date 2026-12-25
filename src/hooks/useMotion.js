import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event) => setReduced(event.matches);
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', handler);
      return () => query.removeEventListener('change', handler);
    }
    return undefined;
  }, []);

  return reduced;
}

export function useActiveSection(ids, { rootMargin = '-45% 0px -50% 0px' } = {}) {
  const [active, setActive] = useState(() => ids[0] ?? 'home');

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') return undefined;
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node) => Boolean(node));
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { rootMargin, threshold: [0, 0.25, 0.55, 0.9] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return active;
}

// Pointer driven CSS variables written straight to the node so mouse moves
// never trigger React re-renders.
export function usePointerVars({ scale = 1, reduced = false } = {}) {
  const [node, setNode] = useState(null);
  const frame = useRef(0);

  const setVars = useCallback(
    (x, y) => {
      if (!node || reduced) return;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        // --px/--py are unitless multipliers consumed as `calc(var(--px) * Xrem)`,
        // so they must stay in -0.5..0.5. Viewport-relative keeps parallax
        // identical at any scroll position.
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        const nx = x / Math.max(window.innerWidth, 1) - 0.5;
        const ny = y / Math.max(window.innerHeight, 1) - 0.5;
        node.style.setProperty('--px', (nx * scale).toFixed(3));
        node.style.setProperty('--py', (ny * scale).toFixed(3));
        node.style.setProperty('--gx', `${x}px`);
        node.style.setProperty('--gy', `${y}px`);
        node.style.setProperty('--tilt-x', `${(ny * -9).toFixed(2)}deg`);
        node.style.setProperty('--tilt-y', `${(nx * 11).toFixed(2)}deg`);
        node.style.setProperty('--mx', `${(nx * 26).toFixed(2)}px`);
        node.style.setProperty('--my', `${(ny * 20).toFixed(2)}px`);
      });
    },
    [node, reduced, scale],
  );

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  const bind = useMemo(
    () => ({
      onPointerMove: (event) =>
        setVars(Number(event.clientX), Number(event.clientY)),
      onPointerLeave: () => {
        if (!node) return;
        node.style.setProperty('--px', '0');
        node.style.setProperty('--py', '0');
        node.style.setProperty('--tilt-x', '0deg');
        node.style.setProperty('--tilt-y', '0deg');
        node.style.setProperty('--mx', '0px');
        node.style.setProperty('--my', '0px');
      },
    }),
    [node, setVars],
  );

  return { ref: setNode, bind };
}

// Scroll velocity exposed as CSS variables for the whole shell.
export function useScrollGlow(reduced = false) {
  const [node, setNode] = useState(null);

  useEffect(() => {
    if (!node || reduced || typeof window === 'undefined') return undefined;
    let last = window.scrollY;
    let raf = 0;
    let glow = 0;
    // Same rule useVisibleProgress follows: write only on change. These vars
    // feed opacity calcs on full-viewport layers, so an identical write every
    // frame keeps style invalidation - and repaint of the canopy - alive at 60fps
    // on a parked page.
    let lastWritten = { glow: null, progress: null };

    const write = (key, value) => {
      if (lastWritten[key] === value) return;
      lastWritten[key] = value;
      node.style.setProperty(key === 'glow' ? '--scroll-glow' : '--scroll-progress', value);
    };

    const tick = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      glow = Math.max(0, Math.min(1, glow * 0.9 + Math.abs(delta) * 0.006));
      const progress = Math.min(
        1,
        y / Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      );
      write('glow', glow.toFixed(3));
      write('progress', progress.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [node, reduced]);

  return setNode;
}

