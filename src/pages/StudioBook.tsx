import { useEffect } from "react";
import { Link } from "react-router-dom";
import { THEMES, BOARDS } from "./Studio";
import "./studio-book.css";

const SPECIMEN: Record<string, string> = { hos: "Playfair Display", cor: "Manrope", cre: "Syne", eco: "Jost", pro: "Marcellus" };
const NAMES = ["Mesa & Olive", "Northline Solar", "Studio Marlo", "Maison Aure", "Halden & Co"];
const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255); };
const darkest = (a: string[]) => a.reduce((m, c) => (lum(c) < lum(m) ? c : m), a[0]);
const LABEL = ["Land", "Explore", "Act"];

const StudioBook = () => {
  useEffect(() => {
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex, nofollow"; document.head.appendChild(m);
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Manrope:wght@500;700&family=Syne:wght@700&family=Jost:wght@400;500&family=Marcellus&family=Inter:wght@400;500;600&display=swap"; document.head.appendChild(l);
    const t = document.title; document.title = "Website Design Booklet | Haven Vertex";
    return () => { m.remove(); l.remove(); document.title = t; };
  }, []);
  return (
    <div className="bk">
      <header className="bk-top"><Link to="/studio" className="bk-link">← Interactive studio</Link><Link to="/" className="bk-link">Main website</Link></header>

      <section className="bk-cover">
        <img src="/logo-horizontal.png" alt="Haven Vertex" />
        <p className="bk-kick">Website Design Collection</p>
        <h1>Volume 01</h1>
        <p className="bk-sub">Five website styles, how each one looks and how each one guides a visitor. Scroll to turn the pages.</p>
        <ol className="bk-toc">{THEMES.map((t, i) => <li key={t.id}><a href={`#${t.id}`}><span>{t.n}</span>{t.name}<em>{t.who}</em></a></li>)}</ol>
      </section>

      {THEMES.map((t, i) => (
        <section className="bk-spread" id={t.id} key={t.id}>
          <article className="bk-page bk-ui">
            <p className="bk-kick">{t.n} · UI</p>
            <h2>{t.name}</h2>
            <p className="bk-who">{t.who}</p>
            <div className="bk-specimen" style={{ fontFamily: `"${SPECIMEN[t.id]}", serif`, background: t.swatches[0], color: darkest(t.swatches) }}><b>Aa</b><span>{NAMES[i]}</span></div>
            <ul className="bk-sw">{t.swatches.map((c) => <li key={c}><i style={{ background: c }} />{c}</li>)}</ul>
            <p className="bk-type"><b>Type</b> {t.hf} for headings, {t.bf} for text.</p>
            <p className="bk-note">{t.note}</p>
            <Link className="bk-btn" to={`/studio?theme=${t.id}#ui`}>Open the live design →</Link>
          </article>
          <article className="bk-page bk-ux">
            <p className="bk-kick">{t.n} · UX</p>
            <h3>The visitor's path</h3>
            <ol>{t.steps.map((st, k) => <li key={k}><span>{k + 1}</span><div><b>{LABEL[k]}</b><p>{st}</p></div></li>)}</ol>
            <Link className="bk-btn ghost" to={`/studio?theme=${t.id}#ux`}>Walk through it →</Link>
          </article>
          {t.id === "hos" && <div className="bk-plates">{BOARDS.map(([src, alt]) => <figure key={src}><img src={src} alt={alt} loading="lazy" /><figcaption>{alt}</figcaption></figure>)}</div>}
        </section>
      ))}

      <section className="bk-end"><h2>Want one of these for your business?</h2><p>Your discovery call is free.</p><Link className="bk-btn" to="/studio#contact">Request my free discovery call</Link></section>
      <footer className="bk-foot">© {new Date().getFullYear()} Haven Vertex</footer>
    </div>
  );
};
export default StudioBook;
