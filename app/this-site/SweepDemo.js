'use client';

import { useEffect, useRef } from 'react';

// The home cards' hover sweep, twice: once as a plain CSS transition (how it
// started) and once driven by JavaScript (how ProjectRow.js does it now), so a
// visitor can run a pointer quickly across both and see the difference. Same
// curve and timings as the real one.
const SWEEP_EASE = 'ease';
const SWEEP_IN_MS = 1100;
const SWEEP_OUT_MS = 700;

// A copy of useSweep in ProjectRow.js: each move starts from wherever the bar is,
// and leaving always takes the full out time
function useSweep() {
  const ref = useRef(null);
  const animation = useRef(null);

  // Stop a running sweep if the page goes away mid-animation
  useEffect(() => () => animation.current?.cancel(), []);

  const to = (target) => {
    const bar = ref.current;
    if (!bar) return;
    const matrix = getComputedStyle(bar).transform;
    const from = matrix === 'none' ? 0 : parseFloat(matrix.slice(7));
    animation.current?.cancel();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : target === 1 ? SWEEP_IN_MS * (1 - from) : SWEEP_OUT_MS;
    animation.current = bar.animate(
      [{ transform: `scaleX(${from})` }, { transform: `scaleX(${target})` }],
      { duration, easing: SWEEP_EASE, fill: 'forwards' },
    );
  };

  return { ref, show: () => to(1), hide: () => to(0) };
}

function Bar({ title, note, children, ...handlers }) {
  return (
    <div className="v3-sweep-demo-bar" tabIndex={0} {...handlers}>
      <span className="v3-sweep-demo-title">{title}</span>
      <span className="v3-row-meta"><span>{note}</span></span>
      {/* Last child, so the invert blends over the text */}
      {children}
    </div>
  );
}

export default function SweepDemo() {
  const sweep = useSweep();

  return (
    <figure className="v3-sweep-demo">
      {/* CSS only: the :hover rule in this-site.scss */}
      <Bar title="Before" note="CSS transition" className="v3-sweep-demo-bar v3-sweep-demo-bar--css">
        <span className="v3-sweep-demo-sweep" aria-hidden="true" />
      </Bar>
      <Bar
        title="Now"
        note="JavaScript"
        onPointerEnter={(e) => e.pointerType === 'mouse' && sweep.show()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && sweep.hide()}
        onFocus={sweep.show}
        onBlur={sweep.hide}
      >
        <span ref={sweep.ref} className="v3-sweep-demo-sweep" aria-hidden="true" />
      </Bar>
      <figcaption className="v3-label v3-sweep-demo-caption">
        <span className="v3-sweep-demo-hint--mouse">Run your pointer quickly across both bars.</span>
        <span className="v3-sweep-demo-hint--touch">Best seen with a mouse: it&rsquo;s a hover.</span>
      </figcaption>
    </figure>
  );
}
