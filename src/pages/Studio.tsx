import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { trackLead } from "@/lib/track";
import { BlobsArt, BottleArt, HouseArt, PlateArt, SolarArt } from "./studioArt";
import "./studio.css";

type ThemeId = "hos" | "cor" | "cre" | "eco" | "pro";
type Theme = { id: ThemeId; n: string; name: string; who: string; hf: string; bf: string; swatches: string[]; bg: string; acc: string; note: string };

const THEMES: Theme[] = [
  { id: "hos", n: "01", name: "Hospitality", who: "Restaurants, cafés, bars, hotels and stays", hf: "Fraunces", bf: "DM Sans", swatches: ["#f4efe6", "#5b6b3a", "#b5603a", "#2b2a22"], bg: "#f4efe6", acc: "#5b6b3a", note: "Warm neutrals, olive and editorial type. Built to make people hungry and book a table." },
  { id: "cor", n: "02", name: "Corporate & Professional", who: "Consultants, agencies, solar and construction", hf: "Manrope", bf: "Inter", swatches: ["#ffffff", "#0b2545", "#3a6ea5", "#9db4d1"], bg: "#eef2f8", acc: "#0b2545", note: "Navy, white and a clean grid. Built to earn trust quickly and win the enquiry." },
  { id: "cre", n: "03", name: "Creative & Lifestyle", who: "Studios, personal brands, beauty and portfolios", hf: "Syne", bf: "Space Grotesk", swatches: ["#fff1e4", "#ff5b3a", "#b79cff", "#ffd23f"], bg: "#fff1e4", acc: "#ff5b3a", note: "Loud colour, expressive type and offbeat layouts. Built to be remembered." },
  { id: "eco", n: "04", name: "E-commerce", who: "Online shops, boutiques and product brands", hf: "Jost", bf: "Inter", swatches: ["#f7f3ef", "#151515", "#a9745b", "#e8d5c8"], bg: "#f7f3ef", acc: "#a9745b", note: "Strong product grids and clear buttons. Built to move people from browsing to the bag." },
  { id: "pro", n: "05", name: "Property & Real Estate", who: "Agencies, developers, architects and accommodation", hf: "Marcellus", bf: "Inter", swatches: ["#ece8e1", "#23272b", "#9a7b4f", "#c9c2b5"], bg: "#ece8e1", acc: "#9a7b4f", note: "Quiet neutrals, space and refined type. Built to make a listing feel like a home." },
];

const d = (i: number) => ({ "--d": i }) as CSSProperties;
const Fake = ({ children, className = "" }: { children: ReactNode; className?: string }) => <span className={className}>{children}</span>;

/* ---------- The five theme concepts (demo content only) ---------- */
const Hospitality = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">Olive &amp; Ember</Fake><nav><Fake>Menu</Fake><Fake>Story</Fake><Fake>Visit</Fake></nav><Fake className="tv-btn">Book a table</Fake></header>
    <section className="tv-hero tv-split">
      <div><p className="tv-eyebrow rv" style={d(0)}>Wood-fired kitchen · Wine bar</p><h3 className="tv-h1 rv" style={d(1)}>Slow food, <em>shared</em> tables.</h3><p className="tv-lead rv" style={d(2)}>Seasonal plates from a wood fire, local wine and a room that feels like home.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">Reserve</Fake><Fake className="tv-link">See the menu →</Fake></div></div>
      <div className="tv-arch rv" style={d(2)}><PlateArt /></div>
    </section>
    <section className="tv-sec"><h4 className="tv-h2 rv" style={d(0)}>Tonight's table</h4>
      {[["Charred leeks, whipped feta, hazelnut", "18"], ["Wood-fired flatbread, olives, rosemary", "16"], ["Slow lamb shoulder, salsa verde", "38"], ["Burnt honey tart, crème fraîche", "14"]].map(([a, p], i) => <div className="tv-menu rv" style={d(i + 1)} key={a}><span>{a}</span><i /><b>{p}</b></div>)}
    </section>
    <section className="tv-sec tv-band"><div className="rv" style={d(0)}><p className="tv-eyebrow">Open Wed–Sun</p><h4 className="tv-h2">Dinner from 5pm. Long lunches on Sunday.</h4></div><Fake className="tv-btn rv">Book a table</Fake></section>
  </>
);

const Corporate = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">Northline <b>Solar</b></Fake><nav><Fake>Solutions</Fake><Fake>Projects</Fake><Fake>About</Fake></nav><Fake className="tv-btn">Get a quote</Fake></header>
    <section className="tv-hero tv-split">
      <div><p className="tv-eyebrow rv" style={d(0)}>Commercial solar · Battery storage</p><h3 className="tv-h1 rv" style={d(1)}>Power your business with certainty.</h3><p className="tv-lead rv" style={d(2)}>Design, install and monitoring for commercial rooftops, with one team accountable from first call to final switch-on.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">Book a site assessment</Fake><Fake className="tv-link">View projects →</Fake></div></div>
      <div className="tv-card-art rv" style={d(2)}><SolarArt /></div>
    </section>
    <section className="tv-stats">{[["12 MW", "installed"], ["98%", "system uptime"], ["300+", "completed projects"]].map(([a, b], i) => <div className="rv" style={d(i)} key={a}><b>{a}</b><span>{b}</span></div>)}</section>
    <section className="tv-sec"><h4 className="tv-h2 rv" style={d(0)}>What we deliver</h4><div className="tv-cards3">{[["Design & engineering", "Site-specific modelling and approvals handled."], ["Installation", "Accredited installers, safe and on schedule."], ["Monitoring & care", "Live performance reports and fast service."]].map(([a, b], i) => <div className="tv-card rv" style={d(i + 1)} key={a}><i /><h5>{a}</h5><p>{b}</p></div>)}</div></section>
  </>
);

const Creative = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">Studio Marlo*</Fake><nav><Fake>Work</Fake><Fake>Shop</Fake><Fake>Hello</Fake></nav><Fake className="tv-btn">Let's talk</Fake></header>
    <section className="tv-hero tv-split">
      <div><p className="tv-eyebrow rv" style={d(0)}>Brand · Illustration · Social</p><h3 className="tv-h1 rv" style={d(1)}>We make things people <u>remember.</u></h3><p className="tv-lead rv" style={d(2)}>A small studio for brands that would rather be loved than liked.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">See our work</Fake></div></div>
      <div className="tv-blob rv" style={d(2)}><BlobsArt /></div>
    </section>
    <div className="tv-ticker" aria-hidden="true"><span>Branding ✺ Packaging ✺ Social ✺ Websites ✺ Branding ✺ Packaging ✺ Social ✺ Websites ✺</span></div>
    <section className="tv-sec"><h4 className="tv-h2 rv" style={d(0)}>Recent work</h4><div className="tv-tiles">{["Bloom Tea", "Kōbo Ceramics", "Sunday Salon", "Wild Ferment"].map((t, i) => <div className={`tv-tile t${i} rv`} style={d(i + 1)} key={t}><span>{t}</span></div>)}</div></section>
  </>
);

const Ecommerce = () => (
  <>
    <div className="tv-promo">Free shipping on orders over $60</div>
    <header className="tv-nav"><Fake className="tv-logo">MAISON AURE</Fake><nav><Fake>Shop</Fake><Fake>Rituals</Fake><Fake>Journal</Fake></nav><Fake className="tv-cart">Bag (2)</Fake></header>
    <section className="tv-hero tv-split">
      <div><p className="tv-eyebrow rv" style={d(0)}>New · The Calm Collection</p><h3 className="tv-h1 rv" style={d(1)}>Skincare, simplified.</h3><p className="tv-lead rv" style={d(2)}>Three steps, clean ingredients and results you can see in two weeks.</p><div className="tv-row rv" style={d(3)}><Fake className="tv-btn">Shop the collection</Fake></div></div>
      <div className="tv-shelf rv" style={d(2)}><BottleArt tone="var(--acc)" /><BottleArt tone="var(--acc2)" h={0.86} /><BottleArt tone="#d9c3b4" h={0.74} /></div>
    </section>
    <section className="tv-sec"><h4 className="tv-h2 rv" style={d(0)}>Bestsellers</h4><div className="tv-grid4">{[["Gentle Cleanser", "$34", "var(--acc)"], ["Barrier Serum", "$58", "var(--acc2)"], ["Daily Cream", "$46", "#d9c3b4"], ["Night Oil", "$52", "var(--acc)"]].map(([a, p, c], i) => <div className="tv-prod rv" style={d(i + 1)} key={a}><div className="tv-prodimg"><BottleArt tone={c} /></div><h5>{a}</h5><div><b>{p}</b><Fake className="tv-add">Add</Fake></div></div>)}</div></section>
  </>
);

const Property = () => (
  <>
    <header className="tv-nav"><Fake className="tv-logo">HALDEN &amp; CO</Fake><nav><Fake>Buy</Fake><Fake>Rent</Fake><Fake>Sell</Fake></nav><Fake className="tv-btn">Book an appraisal</Fake></header>
    <section className="tv-hero tv-stack">
      <div className="tv-photo rv" style={d(0)}><HouseArt /></div>
      <div className="tv-find rv" style={d(2)}><p className="tv-eyebrow">Find your next address</p><h3 className="tv-h1">Homes with room to breathe.</h3><div className="tv-search"><Fake>Buy</Fake><Fake>Newcastle region</Fake><Fake>$800k – $1.4m</Fake><Fake className="tv-btn">Search</Fake></div></div>
    </section>
    <section className="tv-sec"><h4 className="tv-h2 rv" style={d(0)}>Featured listings</h4><div className="tv-cards3">{[["Harbour Rise", "4 bed · 3 bath · 2 car", "$1,285,000"], ["The Courtyard House", "3 bed · 2 bath · 2 car", "$965,000"], ["Ridge Street Residence", "5 bed · 3 bath · 3 car", "$1,450,000"]].map(([a, b, p], i) => <div className="tv-card tv-list rv" style={d(i + 1)} key={a}><div className="tv-listimg" /><h5>{a}</h5><p>{b}</p><b>{p}</b></div>)}</div></section>
  </>
);

const VIEWS: Record<ThemeId, () => JSX.Element> = { hos: Hospitality, cor: Corporate, cre: Creative, eco: Ecommerce, pro: Property };

/* ---------- Page ---------- */
const SERVICES = [
  ["Custom design", "Your brand, your colours and your fonts. Nothing from a template shelf."],
  ["Website care", "Edits, backups, speed and security handled every month."],
  ["SEO & AI search", "Found on Google and in answers from ChatGPT, Gemini and Perplexity."],
  ["Content & copy", "Pages, posts and graphics that sound like you."],
  ["Bookings & automation", "Forms, calendars and emails that run themselves."],
  ["Online shops", "Product pages, checkout and store care."],
];
const STEPS = [
  ["Pick a style", "Tap a theme above and watch it change. Find the feel closest to your business."],
  ["Tell me about you", "Send a short enquiry. I'll book a free 10-minute discovery call."],
  ["I design it your way", "A custom design built around your brand, not a copy of the demo."],
  ["Launch and look after it", "Go live, then I handle your edits and monthly checks."],
];
const NAV = [["Home", "top"], ["Explore Themes", "themes"], ["How It Works", "how"], ["Our Services", "services"], ["Contact", "contact"]];
const KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || "f05e4f0f-cbb4-45ca-9f3b-193145b7fe3c";
const FONTS = "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500;700&family=Manrope:wght@500;700;800&family=Syne:wght@700;800&family=Space+Grotesk:wght@400;500;700&family=Jost:wght@400;500;600&family=Marcellus&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap";

const Studio = () => {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [anim, setAnim] = useState(0);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [touring, setTouring] = useState(false);
  const [menu, setMenu] = useState(false);
  const [origin, setOrigin] = useState<[number, number]>([50, 50]);
  const stageRef = useRef<HTMLDivElement>(null);
  const clearT = useRef<number>();
  const [form, setForm] = useState({ name: "", email: "", business: "", style: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = FONTS; document.head.appendChild(l);
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex, nofollow"; document.head.appendChild(m);
    const prevTitle = document.title; document.title = "Interactive Website Studio | Haven Vertex";
    return () => { l.remove(); m.remove(); document.title = prevTitle; };
  }, []);

  const curRef = useRef(0);
  const pick = useCallback((i: number, from?: MouseEvent<HTMLElement>) => {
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
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const t = THEMES[cur];
  const Cur = VIEWS[t.id];
  const Prev = prev !== null ? VIEWS[THEMES[prev].id] : null;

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

  const frame = { "--f-bg": t.bg, "--f-acc": t.acc } as CSSProperties;

  return (
    <div className="st" id="top" style={frame}>
      <header className="st-nav">
        <Link to="/" className="st-brand" aria-label="Haven Vertex main website"><img src="/logo-horizontal.png" alt="Haven Vertex" /></Link>
        <Link to="/" className="st-back"><span aria-hidden="true">←</span> <span className="long">Back to main website</span><span className="short">Main site</span></Link>
        <button type="button" className="st-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><span /><span /></button>
        <nav className={menu ? "open" : ""} aria-label="Studio">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>)}</nav>
      </header>

      <section className="st-hero">
        <p className="st-eyebrow">Haven Vertex · Interactive Website Studio</p>
        <h1>One website. <em>Five different brands.</em></h1>
        <p className="st-lead">Pick an industry and watch the same website transform: its colours, fonts, imagery, layout and mood. Then tell me about your business and I'll design yours.</p>
        <div className="st-cta"><a className="st-btn gold" href="#themes" onClick={go("themes")}>Explore the themes</a><button type="button" className="st-btn ghost" onClick={() => { setTouring(true); document.getElementById("themes")?.scrollIntoView({ behavior: "smooth" }); }}>▶ Watch it transform</button></div>
        <p className="st-tag">Connect. Automate. Elevate.</p>
      </section>

      <section className="st-explore" id="themes">
        <div className="st-wrap">
          <h2 className="st-h2">Explore the themes</h2>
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
            <div className="st-chrome" aria-hidden="true"><i /><i /><i /><span>{t.name.toLowerCase().replace(/[^a-z]+/g, "-")}-demo.com</span></div>
            <div className="st-stage" ref={stageRef} tabIndex={0} aria-label={`${t.name} website preview. Scroll inside to explore.`}>
              {Prev && <div key={`p${anim}`} className={`tv tv-${THEMES[prev!].id} tv-old`}><Prev /></div>}
              <div key={`c${anim}`} className={`tv tv-${t.id} ${prev !== null ? "tv-new" : ""}`} style={{ "--ox": `${origin[0]}%`, "--oy": `${origin[1]}%` } as CSSProperties}><Cur /></div>
            </div>
          </div>

          <div className="st-info">
            <div><p className="st-eyebrow">Theme {t.n}</p><h3>{t.name}</h3><p>{t.note}</p></div>
            <dl>
              <div><dt>Ideal for</dt><dd>{t.who}</dd></div>
              <div><dt>Typography</dt><dd>{t.hf} + {t.bf}</dd></div>
              <div><dt>Palette</dt><dd className="sw">{t.swatches.map((c) => <i key={c} style={{ background: c }} title={c} />)}</dd></div>
            </dl>
            <a className="st-btn gold" href="#contact" onClick={(e) => { setForm((f) => ({ ...f, style: t.name })); go("contact")(e); }}>I want this style</a>
          </div>
          <p className="st-fine">Demo businesses are made up. Illustrations stand in for photography; your site gets real, art-directed imagery.</p>
        </div>
      </section>

      <section className="st-sec" id="how"><div className="st-wrap"><h2 className="st-h2">How it works</h2><ol className="st-steps">{STEPS.map(([a, b], i) => <li key={a}><span>{String(i + 1).padStart(2, "0")}</span><h3>{a}</h3><p>{b}</p></li>)}</ol></div></section>

      <section className="st-sec tint" id="services"><div className="st-wrap"><h2 className="st-h2">Our services</h2><p className="st-sub">Every theme is just a starting point. Colours, fonts, imagery, layout and features are all customised to your business.</p><div className="st-svc">{SERVICES.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>

      <section className="st-sec" id="contact"><div className="st-wrap st-contact">
        <div><h2 className="st-h2">Request your own</h2><p className="st-sub">Tell me a little about your business. Your discovery call is free, and it's just 10 minutes.</p></div>
        {sent ? <div className="st-done"><h3>Thank you, {form.name.split(" ")[0]}.</h3><p>Your enquiry is in. I'll reply within one business day to book your free discovery call.</p></div> : (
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

      <footer className="st-foot"><div className="st-wrap"><img src="/logo-horizontal.png" alt="Haven Vertex" /><p>Connect. Automate. Elevate.</p><nav aria-label="Footer">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} onClick={go(id)}>{l}</a>)}<Link to="/">Back to main website</Link></nav><small>© {new Date().getFullYear()} Haven Vertex. All rights reserved.</small></div></footer>
    </div>
  );
};

export default Studio;
