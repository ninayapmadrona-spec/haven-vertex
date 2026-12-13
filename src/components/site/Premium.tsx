import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Lavender, Wave } from "./Botanical";
import "./home.css";
import "./premium.css";

/** Every "book a call" button goes to the contact form first, so enquiries
 *  are qualified (budget, platform, goal) before a call is booked. */
export const CALL_LABEL = "Book a 10-minute fit call";

export const BookLink = ({ children = CALL_LABEL, className = "pv-btn" }: { children?: ReactNode; className?: string }) => (
  <Link to="/contact" className={className}>{children}</Link>
);

export const Ticks = ({ items }: { items: string[] }) => (
  <ul className="pv-ticks">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);

export const SectionHead = ({ eyebrow, title, lead, id }: { eyebrow?: string; title: string; lead?: string; id?: string }) => (
  <div className="pv-head">
    {eyebrow && <p className="pv-eyebrow">{eyebrow}</p>}
    <h2 id={id} className="pv-h2 font-serif">{title}</h2>
    {lead && <p className="pv-lead">{lead}</p>}
  </div>
);

export const CtaBand = ({ title, text, button = CALL_LABEL }: { title: string; text: string; button?: string }) => (
  <section className="hv hv-band hv-band-cta pv">
    <Wave flip />
    <div className="hv-deco" aria-hidden="true">
      <Lavender className="text-lavender" style={{ width: 110, right: "14%", bottom: -20, opacity: 0.5 }} />
      <Lavender className="text-lavender" style={{ width: 80, right: "6%", bottom: -30, opacity: 0.35 }} buds={10} />
    </div>
    <div className="container relative z-10">
      <div className="max-w-2xl">
        <h2 className="pv-h2 font-serif" style={{ color: "#fff" }}>{title}</h2>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/80">{text}</p>
        <BookLink className="hv-pill mt-8">{button}</BookLink>
      </div>
    </div>
    <Wave />
  </section>
);
