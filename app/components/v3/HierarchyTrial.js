'use client';

import { useEffect, useState } from 'react';

// Dev-only switch for the hierarchy trial on the Biorce Design System page
// (2026-12-09): toggles .is-hierarchy on the page, which applies steps 1-4 of
// the hierarchy audit (each line one job, promoted item titles, a spacing scale,
// the AI note moved into the facts). Remembered in localStorage, read after
// mount so the first render matches the server's. Remove once decided.
const STORE = 'v3-hierarchy-trial';

export default function HierarchyTrial() {
  const [on, setOn] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { const v = localStorage.getItem(STORE); if (v !== null) setOn(v === '1'); } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    document.querySelector('.v3')?.classList.toggle('is-hierarchy', on);
    try { localStorage.setItem(STORE, on ? '1' : '0'); } catch {}
  }, [on, loaded]);

  return (
    <label className="v3-trial-switch">
      <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
      Hierarchy trial
    </label>
  );
}
