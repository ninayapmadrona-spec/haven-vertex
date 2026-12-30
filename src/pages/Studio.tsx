import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { trackLead } from "@/lib/track";
import { BlobsArt, BottleArt, HouseArt, PlateArt, SolarArt } from "./studioArt";
import "./studio.css";

type ThemeId = "hos" | "cor" | "cre" | "eco" | "pro";
type Theme = { id: ThemeId; n: string; name: string; who: string; hf: string; bf: string; swatches: string[]; bg: string; acc: string; note: string; steps: [string, string, string] };
type Ov = { bg?: string; fg?: string; acc?: string; acc2?: string; hf?: string; bf?: string; rb?: string };
const DEF: Record<ThemeId, Required<Pick<Ov, "bg" | "fg" | "acc" | "acc2" | "hf" | "bf">>> = {
  hos: { bg: "#f6f1e6", fg: "#3a2f24", acc: "#556b2f", acc2: "#c09a6b", hf: "Playfair Display", bf: "Montserrat" },
  cor: { bg: "#ffffff", fg: "#0b2545", acc: "#0b2545", acc2: "#3a6ea5", hf: "Manrope", bf: "Inter" },
  cre: { bg: "#fff1e4", fg: "#1a1033", acc: "#ff5b3a", acc2: "#b79cff", hf: "Syne", bf: "Space Grotesk" },
  eco: { bg: "#f7f3ef", fg: "#151515", acc: "#a9745b", acc2: "#e8d5c8", hf: "Jost", bf: "Inter" },
  pro: { bg: "#ece8e1", fg: "#23272b", acc: "#9a7b4f", acc2: "#c9c2b5", hf: "Marcellus", bf: "Inter" },
};
const FONT_OPTS = ["Fraunces", "DM Sans", "Manrope", "Inter", "Syne", "Space Grotesk", "Jost", "Marcellus", "Playfair Display", "Poppins", "Montserrat", "Cormorant Garamond", "Lora", "Plus Jakarta Sans", "DM Serif Display"];
const SERIFS = ["Fraunces", "Marcellus", "Playfair Display", "Cormorant Garamond", "Lora", "DM Serif Display"];
const stack = (f: string) => `"${f}", ${SERIFS.includes(f) ? "Georgia, serif" : "system-ui, sans-serif"}`;
const RB: Record<string, string> = { Square: "0px", Soft: "10px", Pill: "999px" };

const THEMES: Theme[] = [
  { id: "hos", n: "01", name: "Hospitality", who: "Restaurants, cafés, bars, hotels and stays", hf: "Playfair Display", bf: "Montserrat", swatches: ["#f6f1e6", "#556b2f", "#c09a6b", "#3a2f24"], bg: "#f6f1e6", acc: "#556b2f", note: "Warm neutrals, olive and editorial type. Built to make people hungry and book a table.", steps: ["Mood first, with one clear Reserve button.", "The menu reads in seconds. No PDF to download.", "Opening hours and booking sit together."] },
  { id: "cor", n: "02", name: "Corporate & Professional", who: "Consultants, agencies, solar and construction", hf: "Manrope", bf: "Inter", swatches: ["#ffffff", "#0b2545", "#3a6ea5", "#9db4d1"], bg: "#eef2f8", acc: "#0b2545", note: "Navy, white and a clean grid. Built to earn trust quickly and win the enquiry.", steps: ["A clear promise with proof, above the fold.", "Numbers and services are easy to scan.", "One obvious next step: get a quote."] },
  { id: "cre", n: "03", name: "Creative & Lifestyle", who: "Studios, personal brands, beauty and portfolios", hf: "Syne", bf: "Space Grotesk", swatches: ["#fff1e4", "#ff5b3a", "#b79cff", "#ffd23f"], bg: "#fff1e4", acc: "#ff5b3a", note: "Loud colour, expressive type and offbeat layouts. Built to be remembered.", steps: ["Personality first, with the work one scroll away.", "Projects shown big, never buried.", "A friendly nudge to start a conversation."] },
  { id: "eco", n: "04", name: "E-commerce", who: "Online shops, boutiques and product brands", hf: "Jost", bf: "Inter", swatches: ["#f7f3ef", "#151515", "#a9745b", "#e8d5c8"], bg: "#f7f3ef", acc: "#a9745b", note: "Strong product grids and clear buttons. Built to move people from browsing to the bag.", steps: ["The hero product and offer, instantly.", "A grid built for quick comparing.", "Add to bag in a single tap."] },
  { id: "pro", n: "05", name: "Property & Real Estate", who: "Agencies, developers, architects and accommodation", hf: "Marcellus", bf: "Inter", swatches: ["#ece8e1", "#23272b", "#9a7b4f", "#c9c2b5"], bg: "#ece8e1", acc: "#9a7b4f", note: "Quiet neutrals, space and refined type. Built to make a listing feel like a home.", steps: ["A home to look at, with search right there.", "Listings with price and details at a glance.", "Booking an appraisal is always in reach."] },
];

const d = (i: number) => ({ "--d": i }) as CSSProperties;
const Fake = ({ children, className = "" }: { children: ReactNode; className?: string }) => <span className={className}>{children}</span>;

/* ---------- The five theme concepts (demo content only) ---------- */
const Hospitality = () => (
  <>
    <header className="tv-nav mo-nav"><Fake className="tv-logo mo-logo">Mesa &amp; Olive<small>Modern Bistro</small></Fake><nav><Fake>Home</Fake><Fake>Our Story</Fake><Fake>Menu</Fake><Fake>What's On</Fake><Fake>Contact</Fake></nav><Fake className="tv-btn mo-btn">Book a table</Fake></header>
    <section className="mo-hero" data-step="0" style={{ backgroundImage: "linear-gradient(90deg,rgba(30,24,16,.72),rgba(30,24,16,.15) 70%),url(/studio/mo-hero.jpg)" }}>
      <p className="rv" style={d(0)}>Welcome to</p><h3 className="rv" style={d(1)}>Mesa &amp; Olive</h3><p className="mo-tag rv" style={d(2)}>Eat · Drink · Gather</p>
      <p className="mo-lead rv" style={d(3)}>A modern bistro inspired by fresh ingredients, seasonal flavours and great company.</p>
      <Fake className="tv-btn mo-btn rv">Book a table →</Fake>
    </section>
    <section className="mo-seasonal" data-step="1"><img src="/studio/mo-salmon.jpg" alt="Seared salmon on risotto" /><div className="rv" style={d(0)}><span className="mo-leaf" aria-hidden="true">❦</span><h4>Seasonal Dishes.<br />Local Ingredients.</h4><p>A thoughtfully curated menu that celebrates fresh, local produce and timeless favourites.</p><Fake className="mo-ghost">Explore our menu</Fake></div><img src="/studio/mo-pasta.jpg" alt="Tagliatelle with parmesan" /></section>
    <section className="mo-story" data-step="2"><div className="rv" style={d(0)}><small>Our story</small><h4>A Bistro for<br />Good Company</h4><p>Mesa &amp; Olive was created for people who appreciate good food, great company and a relaxed, welcoming atmosphere.</p><Fake className="mo-ghost light">Our story</Fake></div><img src="/studio/mo-story.jpg" alt="Dining room" /></section>
    <section className="mo-visit"><div><b>Open Wed–Sun</b><span>Dinner from 5pm · Long lunches on Sunday</span></div><Fake className="tv-btn mo-btn">Book a table</Fake></section>
  </>
);

const Corporate = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">Northline <b>Solar</b></Fake><nav><Fake>Solutions</Fake><Fake>Projects</Fake><Fake>About</Fake></nav><Fake className="tv-btn">Get a quote</Fake></header>
    <section className="tv-hero tv-split" data-step="0">
      <div><p className="tv-eyebrow rv" style={d(0)}>Commercial solar · Battery storage</p><h3 className="tv-h1 rv" style={d(1)}>Power your business with certainty.</h3><p className="tv-lead rv" style={d(2)}>Design, install and monitoring for commercial rooftops, with one team accountable from first call to final switch-on.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">Book a site assessment</Fake><Fake className="tv-link">View projects →</Fake></div></div>
      <div className="tv-card-art rv" style={d(2)}><SolarArt /></div>
    </section>
    <section className="tv-stats">{[["12 MW", "installed"], ["98%", "system uptime"], ["300+", "completed projects"]].map(([a, b], i) => <div className="rv" style={d(i)} key={a}><b>{a}</b><span>{b}</span></div>)}</section>
    <section className="tv-sec" data-step="1"><h4 className="tv-h2 rv" style={d(0)}>What we deliver</h4><div className="tv-cards3">{[["Design & engineering", "Site-specific modelling and approvals handled."], ["Installation", "Accredited installers, safe and on schedule."], ["Monitoring & care", "Live performance reports and fast service."]].map(([a, b], i) => <div className="tv-card rv" style={d(i + 1)} key={a}><i /><h5>{a}</h5><p>{b}</p></div>)}</div></section>
    <section className="tv-sec tv-cta" data-step="2"><h4 className="tv-h2">Ready to talk about your roof?</h4><Fake className="tv-btn">Get a quote</Fake></section>
  </>
);

const Creative = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">Studio Marlo*</Fake><nav><Fake>Work</Fake><Fake>Shop</Fake><Fake>Hello</Fake></nav><Fake className="tv-btn">Let's talk</Fake></header>
    <section className="tv-hero tv-split" data-step="0">
      <div><p className="tv-eyebrow rv" style={d(0)}>Brand · Illustration · Social</p><h3 className="tv-h1 rv" style={d(1)}>We make things people <u>remember.</u></h3><p className="tv-lead rv" style={d(2)}>A small studio for brands that would rather be loved than liked.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">See our work</Fake></div></div>
      <div className="tv-blob rv" style={d(2)}><BlobsArt /></div>
    </section>
    <div className="tv-ticker" aria-hidden="true"><span>Branding ✺ Packaging ✺ Social ✺ Websites ✺ Branding ✺ Packaging ✺ Social ✺ Websites ✺</span></div>
    <section className="tv-sec" data-step="1"><h4 className="tv-h2 rv" style={d(0)}>Recent work</h4><div className="tv-tiles">{["Bloom Tea", "Kōbo Ceramics", "Sunday Salon", "Wild Ferment"].map((t, i) => <div className={`tv-tile t${i} rv`} style={d(i + 1)} key={t}><span>{t}</span></div>)}</div></section>
    <section className="tv-sec tv-cta" data-step="2"><h4 className="tv-h2">Got a project in mind?</h4><Fake className="tv-btn">Say hello</Fake></section>
  </>
);

const Ecommerce = () => (
  <>
    <div className="tv-promo">Free shipping on orders over $60</div>
    <header className="tv-nav"><Fake className="tv-logo">MAISON AURE</Fake><nav><Fake>Shop</Fake><Fake>Rituals</Fake><Fake>Journal</Fake></nav><Fake className="tv-cart">Bag (2)</Fake></header>
    <section className="tv-hero tv-split" data-step="0">
      <div><p className="tv-eyebrow rv" style={d(0)}>New · The Calm Collection</p><h3 className="tv-h1 rv" style={d(1)}>Skincare, simplified.</h3><p className="tv-lead rv" style={d(2)}>Three steps, clean ingredients and results you can see in two weeks.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">Shop the collection</Fake></div></div>
      <div className="tv-shelf rv" style={d(2)}><BottleArt tone="var(--acc)" /><BottleArt tone="var(--acc2)" h={0.86} /><BottleArt tone="#d9c3b4" h={0.74} /></div>
    </section>
    <section className="tv-sec" data-step="1"><h4 className="tv-h2 rv" style={d(0)}>Bestsellers</h4><div className="tv-grid4">{[["Gentle Cleanser", "$34", "var(--acc)"], ["Barrier Serum", "$58", "var(--acc2)"], ["Daily Cream", "$46", "#d9c3b4"], ["Night Oil", "$52", "var(--acc)"]].map(([a, p, c], i) => <div className="tv-prod rv" style={d(i + 1)} key={a}><div className="tv-prodimg"><BottleArt tone={c} /></div><h5>{a}</h5><div><b>{p}</b><Fake className="tv-add">Add</Fake></div></div>)}</div></section>
    <section className="tv-sec tv-cta" data-step="2"><h4 className="tv-h2">Free shipping on orders over $60</h4><Fake className="tv-btn">Shop now</Fake></section>
  </>
);

const Property = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">HALDEN &amp; CO</Fake><nav><Fake>Buy</Fake><Fake>Rent</Fake><Fake>Sell</Fake></nav><Fake className="tv-btn">Book an appraisal</Fake></header>
    <section className="tv-hero tv-stack" data-step="0">
      <div className="tv-photo rv" style={d(0)}><HouseArt /></div>
      <div className="tv-find rv" style={d(2)}><p className="tv-eyebrow">Find your next address</p><h3 className="tv-h1">Homes with room to breathe.</h3><div className="tv-search"><Fake>Buy</Fake><Fake>Newcastle region</Fake><Fake>$800k – $1.4m</Fake><Fake className="tv-btn">Search</Fake></div></div>
    </section>
    <section className="tv-sec" data-step="1"><h4 className="tv-h2 rv" style={d(0)}>Featured listings</h4><div className="tv-cards3">{[["Harbour Rise", "4 bed · 3 bath · 2 car", "$1,285,000"], ["The Courtyard House", "3 bed · 2 bath · 2 car", "$965,000"], ["Ridge Street Residence", "5 bed · 3 bath · 3 car", "$1,450,000"]].map(([a, b, p], i) => <div className="tv-card tv-list rv" style={d(i + 1)} key={a}><div className="tv-listimg" /><h5>{a}</h5><p>{b}</p><b>{p}</b></div>)}</div></section>
    <section className="tv-sec tv-cta" data-step="2"><h4 className="tv-h2">Thinking of selling?</h4><Fake className="tv-btn">Book an appraisal</Fake></section>
  </>
);

const VIEWS: Record<ThemeId, () => JSX.Element> = { hos: Hospitality, cor: Corporate, cre: Creative, eco: Ecommerce, pro: Property };

const KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || "f05e4f0f-cbb4-45ca-9f3b-193145b7fe3c";
const FONTS = "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500;700&family=Manrope:wght@500;700;800&family=Syne:wght@700;800&family=Space+Grotesk:wght@400;500;700&family=Jost:wght@400;500;600&family=Marcellus&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&family=Playfair+Display:wght@500;700&family=Poppins:wght@400;500;600&family=Montserrat:wght@500;700&family=Cormorant+Garamond:wght@500;700&family=Lora:wght@500;700&family=DM+Serif+Display&display=swap";

/* ---------- Page ---------- */
const BOARDS = [
  ["/studio/board-2.jpg", "Mesa & Olive: website concept and UI elements"],
  ["/studio/board-1.jpg", "Mesa & Olive: brand styleboard"],
  ["/studio/board-3.jpg", "Olivora Ristorante: brand kit"],
  ["/studio/board-4.jpg", "Terraluna Italian Kitchen: brand kit"],
];
const NAV = [["UI", "ui"], ["UX", "ux"], ["Contact", "contact"]];
const JOURNEY = ["Land", "Explore", "Act"];
const EDIT_KEY = "hv-studio-edits";

const Studio = () => {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [anim, setAnim] = useState(0);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [touring, setTouring] = useState(false);
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState(0);
  const [origin, setOrigin] = useState<[number, number]>([50, 50]);
  const stageRef = useRef<HTMLDivElement>(null);
  const clearT = useRef<number>();
  const curRef = useRef(0);
  const [form, setForm] = useState({ name: "", email: "", business: "", style: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const editMode = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("edit");
  const [edits, setEdits] = useState<Partial<Record<ThemeId, Ov>>>(() => {
    try { return JSON.parse(localStorage.getItem(EDIT_KEY) || "{}"); } catch { return {}; }
  });
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState("");
  const [board, setBoard] = useState<number | null>(null);

  useEffect(() => {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = FONTS; document.head.appendChild(l);
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex, nofollow"; document.head.appendChild(m);
    const prevTitle = document.title; document.title = "UI & UX Studio | Haven Vertex";
    return () => { l.remove(); m.remove(); document.title = prevTitle; };
  }, []);

  const pick = useCallback((i: number, from?: MouseEvent<HTMLElement>) => {
    setBoard(null);
    const c = curRef.current;
    if (c === i) return;
    const st = stageRef.current?.getBoundingClientRect();
    if (from && st) setOrigin([((from.clientX - st.left) / st.width) * 100, Math.max(0, Math.min(100, ((from.clientY - st.top) / st.height) * 100))]);
    else setOrigin([50, 45]);
    curRef.current = i;
    setPrev(c); setCur(i); setAnim((a) => a + 1);
    window.clearTimeout(clearT.current);
    clearT.current = window.setTimeout(() => setPrev(null), 1100);
  }, []);

  useEffect(() => {
    if (!touring) return;
    const t = window.setInterval(() => pick((cur + 1) % THEMES.length), 3400);
    return () => window.clearInterval(t);
  }, [touring, cur, pick]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault(); setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const t = THEMES[cur];
  const ov = (th: Theme): Ov => (editMode ? edits[th.id] || {} : {});
  const lay = (th: Theme, extra?: CSSProperties): CSSProperties => {
    const o = ov(th); const st: Record<string, string> = {};
    if (o.bg) st["--bg"] = o.bg; if (o.fg) st["--fg"] = o.fg; if (o.acc) st["--acc"] = o.acc; if (o.acc2) st["--acc2"] = o.acc2;
    if (o.hf) st["--hf"] = stack(o.hf); if (o.bf) st["--bf"] = stack(o.bf); if (o.rb) st["--rb"] = o.rb;
    return { ...st, ...extra } as CSSProperties;
  };
  const Cur = VIEWS[t.id];
  const Prev = prev !== null ? VIEWS[THEMES[prev].id] : null;

  const setEdit = (patch: Ov) => setEdits((e) => {
    const n = { ...e, [t.id]: { ...(e[t.id] || {}), ...patch } };
    try { localStorage.setItem(EDIT_KEY, JSON.stringify(n)); } catch { /* ignore */ }
    return n;
  });
  const resetEdit = () => setEdits((e) => {
    const n = { ...e }; delete n[t.id];
    try { localStorage.setItem(EDIT_KEY, JSON.stringify(n)); } catch { /* ignore */ }
    return n;
  });
  const effective = { ...DEF[t.id], ...(edits[t.id] || {}) };
  const settingsText = JSON.stringify({ theme: t.name, ...effective, buttonShape: (edits[t.id]?.rb && Object.keys(RB).find((k) => RB[k] === edits[t.id]!.rb)) || "default" }, null, 2);
  const copy = async () => {
    try { await navigator.clipboard.writeText(settingsText); setCopied("Copied. Paste it to Claude to make it permanent."); } catch { setCopied("Select the text below and copy it."); }
  };

  const openBoard = (i: number) => {
    setTouring(false); setBoard(i);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const showStep = (i: number) => {
    setStep(i);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      const layer = stageRef.current?.querySelector<HTMLElement>(".tv:not(.tv-old)");
      const el = layer?.querySelector<HTMLElement>(`[data-step="${i}"]`);
      if (!layer || !el) return;
      layer.scrollTo({ top: Math.max(0, el.offsetTop - 64), behavior: "smooth" });
      el.classList.remove("tv-pulse"); void el.offsetWidth; el.classList.add("tv-pulse");
      window.setTimeout(() => el.classList.remove("tv-pulse"), 1900);
    }, 550);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) { toast({ title: "Please check the form", description: "Add your name and a valid email.", variant: "destructive" }); return; }
    setSending(true);
    fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: KEY, subject: `[HAVEN VERTEX] Studio enquiry from ${form.name}`, from_name: "Haven Vertex website", botcheck: "", name: form.name, email: form.email, business: form.business || "-", style_chosen: form.style || t.name, message: form.message || "-" }),
    }).then((r) => r.json()).then((j) => { if (!(j.success === true || j.success === "true")) throw new Error(j.message); trackLead("studio"); setSent(true); })
      .catch(() => toast({ title: "Couldn't send your details", description: "Please email hello@havenvertex.com directly.", variant: "destructive" }))
      .finally(() => setSending(false));
  };

  const frame = { "--f-bg": ov(t).bg || t.bg, "--f-acc": ov(t).acc || t.acc } as CSSProperties;
  const swatches = editMode && edits[t.id] ? [effective.bg, effective.fg, effective.acc, effective.acc2] : t.swatches;

  return (
    <div className="st" id="top" style={frame}>
      <header className="st-nav">
        <Link to="/" className="st-brand" aria-label="Haven Vertex main website"><img src="/logo-horizontal.png" alt="Haven Vertex" /></Link>
        <Link to="/" className="st-back"><span aria-hidden="true">←</span> <span className="long">Back to main website</span><span className="short">Main site</span></Link>
        <button type="button" className="st-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><span /><span /></button>
        <nav className={menu ? "open" : ""} aria-label="Studio">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>)}</nav>
      </header>

      <section className="st-explore" id="ui">
        <div className="st-wrap">
          <p className="st-eyebrow">Part 1 · UI</p>
          <h1 className="st-h1">How it looks.</h1>
          <p className="st-sub">Tap a style and watch one website become a different brand.</p>
          <div className="st-pick" role="group" aria-label="Choose a website theme">
            {THEMES.map((th, i) => (
              <button key={th.id} type="button" aria-pressed={i === cur} className={i === cur ? "on" : ""} onClick={(e) => { setTouring(false); pick(i, e); }}>
                <small>{th.n}</small><b>{th.name}</b><span className="sw">{th.swatches.map((c) => <i key={c} style={{ background: c }} />)}</span>
              </button>
            ))}
          </div>
          <div className="st-tools">
            <div className="seg" role="group" aria-label="Preview size">
              <button type="button" aria-pressed={device === "desktop"} className={device === "desktop" ? "on" : ""} onClick={() => setDevice("desktop")}>Desktop</button>
              <button type="button" aria-pressed={device === "mobile"} className={device === "mobile" ? "on" : ""} onClick={() => setDevice("mobile")}>Mobile</button>
            </div>
            <button type="button" className="st-btn ghost sm" onClick={() => setTouring((v) => !v)}>{touring ? "❚❚ Pause tour" : "▶ Auto tour"}</button>
          </div>

          <div className={`st-device ${device}`}>
            <div className="st-chrome" aria-hidden="true"><i /><i /><i /><span>{board !== null ? "design-collection.com" : `${t.name.toLowerCase().replace(/[^a-z]+/g, "-")}-demo.com`}</span></div>
            <div className="st-stage" ref={stageRef} tabIndex={0} aria-label={`${t.name} website preview. Scroll inside to explore.`}>
              {board !== null && <div className="tv-board" tabIndex={0}><img src={BOARDS[board][0]} alt={BOARDS[board][1]} /></div>}
              {board === null && Prev && <div key={`p${anim}`} className={`tv tv-${THEMES[prev!].id} tv-old`} style={lay(THEMES[prev!])}><Prev /></div>}
              {board === null && <div key={`c${anim}`} className={`tv tv-${t.id} ${prev !== null ? "tv-new" : ""}`} style={lay(t, { "--ox": `${origin[0]}%`, "--oy": `${origin[1]}%` } as CSSProperties)}><Cur /></div>}
            </div>
          </div>

          <div className="st-info">
            <div><h3>{board !== null ? BOARDS[board][1] : t.name}</h3>{board !== null ? <p><button type="button" className="st-linkbtn" onClick={() => setBoard(null)}>← Back to {t.name} preview</button></p> : <p>{editMode && edits[t.id] ? `${effective.hf} + ${effective.bf}` : `${t.hf} + ${t.bf}`}</p>}</div>
            <span className="sw big" aria-label="Palette">{swatches.map((c) => <i key={c} style={{ background: c }} title={c} />)}</span>
            <a className="st-btn gold" href="#contact" onClick={(e) => { setForm((f) => ({ ...f, style: t.name })); go("contact")(e); }}>I want this style</a>
          </div>
          <div className="st-coll">
            <p className="st-eyebrow">Design collection · Vol. 01</p>
            <div className="st-boards">
              {BOARDS.map(([src, alt], i) => <button key={src} type="button" className={board === i ? "on" : ""} onClick={() => openBoard(i)} aria-label={`View in preview: ${alt}`}><img src={src} alt={alt} loading="lazy" /></button>)}
            </div>
          </div>
          <p className="st-fine">Demo businesses. Tap a board to view it in the desktop or mobile preview.</p>
        </div>
      </section>

      <section className="st-sec" id="ux">
        <div className="st-wrap">
          <p className="st-eyebrow">Part 2 · UX</p>
          <h2 className="st-h2">How it works for your visitor.</h2>
          <p className="st-sub">Follow a visitor through the {t.name.toLowerCase()} site in three steps.</p>
          <ol className="st-journey">
            {JOURNEY.map((label, i) => (
              <li key={label} className={step === i ? "on" : ""}>
                <span className="n">{i + 1}</span>
                <h3>{label}</h3>
                <p>{t.steps[i]}</p>
                <button type="button" onClick={() => showStep(i)}>Show me in the preview ↑</button>
              </li>
            ))}
          </ol>
          <div className="st-pick st-pick-s" role="group" aria-label="Switch theme for the journey">
            {THEMES.map((th, i) => <button key={th.id} type="button" className={i === cur ? "on" : ""} aria-pressed={i === cur} onClick={(e) => { setTouring(false); pick(i, e); }}><b>{th.name}</b></button>)}
          </div>
        </div>
      </section>

      <section className="st-sec tint" id="contact"><div className="st-wrap st-contact">
        <div><h2 className="st-h2">Request your own.</h2><p className="st-sub">Your discovery call is free.</p></div>
        {sent ? <div className="st-done"><h3>Thank you, {form.name.split(" ")[0]}.</h3><p>Your enquiry is in. I'll reply within one business day.</p></div> : (
          <form onSubmit={submit} noValidate>
            <label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required /></label>
            <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required /></label>
            <label>Business or website<input value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} /></label>
            <label>Style you like<select value={form.style} onChange={(e) => setForm({ ...form, style: e.target.value })}><option value="">Not sure yet</option>{THEMES.map((th) => <option key={th.id} value={th.name}>{th.name}</option>)}<option value="Something else">Something else</option></select></label>
            <label className="full">Anything I should know?<textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
            <button className="st-btn gold full" type="submit" disabled={sending}>{sending ? "Sending…" : "Request my free discovery call"}</button>
          </form>
        )}
      </div></section>

      <footer className="st-foot"><div className="st-wrap"><img src="/logo-horizontal.png" alt="Haven Vertex" /><nav aria-label="Footer"><Link to="/">Back to main website</Link></nav><small>© {new Date().getFullYear()} Haven Vertex. All rights reserved.</small></div></footer>

      {editMode && (
        <aside className={`st-edit ${panel ? "open" : ""}`} aria-label="Edit theme">
          <button type="button" className="st-edit-h" onClick={() => setPanel((v) => !v)}>✎ Edit theme: {t.name} <span>{panel ? "−" : "+"}</span></button>
          {panel && (
            <div className="st-edit-b">
              {([["bg", "Background"], ["fg", "Text"], ["acc", "Accent"], ["acc2", "Accent 2"]] as const).map(([k, label]) => (
                <label key={k} className="row">{label}<input type="color" value={effective[k]} onChange={(e) => setEdit({ [k]: e.target.value })} /></label>
              ))}
              <label className="row">Heading font<select value={effective.hf} onChange={(e) => setEdit({ hf: e.target.value })}>{FONT_OPTS.map((f) => <option key={f}>{f}</option>)}</select></label>
              <label className="row">Body font<select value={effective.bf} onChange={(e) => setEdit({ bf: e.target.value })}>{FONT_OPTS.map((f) => <option key={f}>{f}</option>)}</select></label>
              <label className="row">Buttons<select value={(Object.keys(RB).find((k) => RB[k] === edits[t.id]?.rb)) || ""} onChange={(e) => setEdit({ rb: e.target.value ? RB[e.target.value] : undefined })}><option value="">Theme default</option>{Object.keys(RB).map((k) => <option key={k}>{k}</option>)}</select></label>
              <div className="acts"><button type="button" onClick={resetEdit}>Reset</button><button type="button" className="p" onClick={copy}>Copy settings</button></div>
              {copied && <p className="msg">{copied}</p>}
              <textarea readOnly value={settingsText} rows={6} onFocus={(e) => e.currentTarget.select()} />
              <p className="note">Edits show only in this browser until I make them permanent.</p>
            </div>
          )}
        </aside>
      )}
    </div>
  );
};

export default Studio;
