import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode, TouchEvent } from "react";
import { Link } from "react-router-dom";
import { THEMES, BOARDS } from "./Studio";
import "./studio-book.css";

const SPECIMEN: Record<string, string> = { hos: "Playfair Display", cor: "Manrope", cre: "Syne", eco: "Jost", pro: "Marcellus" };
const NAMES = ["Mesa & Olive", "Northline Solar", "Studio Marlo", "Maison Aure", "Halden & Co"];
const LABEL = ["Land", "Explore", "Act"];
const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255); };
const darkest = (a: string[]) => a.reduce((m, c) => (lum(c) < lum(m) ? c : m), a[0]);
const TOTAL = 15; // cover, contents, how-to, 5 x (UI, UX), boards, end

const StudioBook = () => {
  const [single, setSingle] = useState(() => typeof window !== "undefined" && window.innerWidth < 860);
  const [f, setF] = useState(0);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex, nofollow"; document.head.appendChild(m);
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Manrope:wght@500;700&family=Syne:wght@700&family=Jost:wght@400;500&family=Marcellus&family=Inter:wght@400;500;600&display=swap"; document.head.appendChild(l);
    const t = document.title; document.title = "Website Design Booklet | Haven Vertex";
    const onR = () => setSingle((s) => { const n = window.innerWidth < 860; if (n !== s) setF(0); return n; });
    window.addEventListener("resize", onR);
    return () => { m.remove(); l.remove(); document.title = t; window.removeEventListener("resize", onR); };
  }, []);

  const per = single ? 1 : 2;
  const sheets = Math.ceil(TOTAL / per);
  const maxF = single ? TOTAL - 1 : Math.floor((TOTAL - 1) / 2);
  const next = useCallback(() => setF((x) => Math.min(maxF, x + 1)), [maxF]);
  const prev = useCallback(() => setF((x) => Math.max(0, x - 1)), []);
  const toPage = (p: number) => setF(single ? p : Math.ceil(p / 2));
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [next, prev]);

  const foot = (n: number) => <span className="bk-num">{n + 1}</span>;
  const page = (p: number): ReactNode => {
    if (p === 0) return (
      <div className="bk-in bk-cover"><img src="/logo-horizontal.png" alt="Haven Vertex" /><div><p className="bk-kick">Website Design Collection</p><h1>Volume 01</h1><p className="bk-sub">Five website styles: how each one looks, and how each one guides a visitor.</p></div><small>Turn the page →</small></div>
    );
    if (p === 1) return (
      <div className="bk-in"><p className="bk-kick">Contents</p><h2>Five styles</h2>
        <ol className="bk-toc">{THEMES.map((t, i) => <li key={t.id}><button type="button" onClick={() => toPage(3 + i * 2)}><span>{t.n}</span><b>{t.name}</b><em>{t.who}</em></button></li>)}</ol>
        <p className="bk-tip">Tap a style to jump to it. Use the arrows, swipe, or the left and right keys to turn pages.</p>{foot(p)}</div>
    );
    if (p === 2) return (
      <div className="bk-in"><p className="bk-kick">How to read this</p><h2>UI and UX</h2>
        <div className="bk-fact"><h3>UI is how it looks.</h3><p>Colours, fonts and the feel of the design. It sits on the left page of each style.</p></div>
        <div className="bk-fact"><h3>UX is how it works.</h3><p>The path a visitor takes, from landing to taking action. It sits on the right page.</p></div>
        <p className="bk-tip">Every style has a live version you can click through.</p>{foot(p)}</div>
    );
    if (p >= 3 && p <= 12) {
      const i = Math.floor((p - 3) / 2); const t = THEMES[i];
      if (p % 2 === 1) return (
        <div className="bk-in"><p className="bk-kick">{t.n} · UI</p><h2>{t.name}</h2><p className="bk-who">{t.who}</p>
          <div className="bk-specimen" style={{ fontFamily: `"${SPECIMEN[t.id]}", serif`, background: t.swatches[0], color: darkest(t.swatches) }}><b>Aa</b><span>{NAMES[i]}</span></div>
          <ul className="bk-sw">{t.swatches.map((c) => <li key={c}><i style={{ background: c }} />{c}</li>)}</ul>
          <p className="bk-type"><b>Type</b> {t.hf} for headings, {t.bf} for text.</p><p className="bk-note">{t.note}</p>
          <Link className="bk-btn" to={`/studio?theme=${t.id}#ui`}>Open the live design →</Link>{foot(p)}</div>
      );
      return (
        <div className="bk-in bk-ux"><p className="bk-kick">{t.n} · UX</p><h3>The visitor's path</h3>
          <ol>{t.steps.map((st, k) => <li key={k}><span>{k + 1}</span><div><b>{LABEL[k]}</b><p>{st}</p></div></li>)}</ol>
          <Link className="bk-btn ghost" to={`/studio?theme=${t.id}#ux`}>Walk through it →</Link>{foot(p)}</div>
      );
    }
    if (p === 13) return (
      <div className="bk-in"><p className="bk-kick">Hospitality · brand boards</p><h3>Mesa &amp; Olive and friends</h3>
        <div className="bk-plates">{BOARDS.map(([src, alt]) => <figure key={src}><img src={src} alt={alt} loading="lazy" /><figcaption>{alt}</figcaption></figure>)}</div>{foot(p)}</div>
    );
    return (
      <div className="bk-in bk-end"><h2>Want one of these for your business?</h2><p>Your discovery call is free.</p><Link className="bk-btn" to="/studio#contact">Request my free discovery call</Link><Link className="bk-btn ghost" to="/">Back to main website</Link></div>
    );
  };

  const shift = single ? "0" : f === 0 ? "-25%" : "0";
  const shown = single ? `Page ${Math.min(f, TOTAL - 1) + 1} of ${TOTAL}` : f === 0 ? `Cover` : `Pages ${f * 2} to ${f * 2 + 1} of ${TOTAL}`;

  return (
    <div className="bk">
      <header className="bk-top"><Link to="/studio" className="bk-link">← Interactive studio</Link><Link to="/" className="bk-link">Main website</Link></header>
      <div className="bk-stage" onTouchStart={(e: TouchEvent) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e: TouchEvent) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (dx < -40) next(); if (dx > 40) prev(); }}>
        <div className={`bk-book ${single ? "single" : ""}`} style={{ transform: `translateX(${shift})` }}>
          {Array.from({ length: sheets }, (_, i) => {
            const flipped = i < f;
            return (
              <div key={i} className={`bk-sheet ${flipped ? "flipped" : ""}`} style={{ zIndex: flipped ? i : sheets - i }}>
                <div className="bk-face front" aria-hidden={flipped}>{page(i * per)}</div>
                <div className="bk-face back" aria-hidden={!flipped}>{!single && i * per + 1 < TOTAL ? page(i * per + 1) : null}</div>
              </div>
            );
          })}
        </div>
      </div>
      <nav className="bk-ctl" aria-label="Turn pages"><button type="button" onClick={prev} disabled={f === 0}>← Previous</button><span aria-live="polite">{shown}</span><button type="button" onClick={next} disabled={f === maxF}>Next →</button></nav>
    </div>
  );
};
export default StudioBook;
