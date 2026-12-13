import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { BookLink, CtaBand, SectionHead, Ticks } from "@/components/site/Premium";
import seo from "@/lib/seo/pages.json";
import ttImage from "@/assets/portfolio-tt-new-energy.webp";
import ssImage from "@/assets/portfolio-satellite-solar.webp";

const siteUrl = (import.meta.env.VITE_SITE_URL || seo.siteUrl).replace(/\/$/, "");

const platforms = ["WordPress", "Wix Studio", "Squarespace", "Shopify", "Duda"];

const compare: [string, string][] = [
  ["Updates sit in a queue for days", "Updates are live within 1–2 business days"],
  ["You explain your business to a new account manager every quarter", "You work with me, every time, from first call to final fix"],
  ["Forms, links and plugins break without anyone noticing", "Monthly checks catch problems before your customers do"],
  ["SEO is a one-off report that gathers dust", "SEO and AI search visibility are applied, tracked and reported monthly"],
  ["Logins and access are scattered across freelancers", "Access is documented, secure and handed back in full if we part ways"],
];

const pillars = [
  {
    n: "01", title: "Website Design & Redesign", link: "See design projects",
    text: "A modern, fast website built around how your customers actually decide. Clear structure, strong mobile layout and every enquiry path tested before launch.",
    items: ["New builds and full redesigns", "Built on WordPress, Wix Studio, Squarespace, Shopify or Duda", "SEO foundations set up from day one"],
  },
  {
    n: "02", title: "Website Management & Care", link: "See care plans",
    text: "Your website, maintained to a standard. Content updates, monthly technical checks, backups and fixes, handled by someone who knows your site inside out.",
    items: ["Updates live within 1–2 business days", "Monthly health check: speed, forms, links, security", "A short monthly report in plain English"],
  },
  {
    n: "03", title: "SEO & AI Search Visibility", link: "See SEO retainer",
    text: "Get found on Google and in AI answers from ChatGPT, Gemini and Perplexity. On-page, technical and local SEO, plus the clear structure AI tools need to understand your business.",
    items: ["On-page and technical SEO: content, speed and indexing", "Local SEO: Google Business Profile, directory listings and citations", "AI SEO (GEO & AEO): structured data, FAQ content and clear answers", "Search Console and GA4 tracking with monthly reporting"],
  },
];

type Work = { client: string; meta: string; platform: string; image?: string; alt?: string; url?: string; items: string[] };
const work: Work[] = [
  {
    client: "TT New Energy",
    meta: "Solar & Battery Distributor · Website Updates, Foundational SEO & AI Search Setup",
    platform: "Squarespace",
    image: ttImage,
    alt: "TT New Energy website homepage showing WHES battery storage systems",
    url: "https://www.ttnewenergy.com.au/",
    items: [
      "Website improvements, including a WHES battery landing page with brand-accurate styling",
      "Refined buttons and enquiry paths, so visitors know exactly where to go next",
      "An animated map showing the company's presence across Australian cities",
      "One month of foundational on-page SEO: WHES-first page titles, descriptions and page structure",
      "AI search setup: an llms.txt summary so tools like ChatGPT and Gemini describe WHES and TT's local Australian support accurately",
    ],
  },
  {
    client: "Satellite Solar",
    meta: "Solar Installer · Website Creation & Management",
    platform: "Wix",
    image: ssImage,
    alt: "Satellite Solar website homepage with solar dashboard hero",
    url: "https://www.satellitesolar.com.au/",
    items: [
      "A clean, logical site structure built on Wix",
      "Responsive layouts that work smoothly on mobile and desktop",
      "Clear enquiry paths from every key page",
      "Product filtering and a solar savings calculator to help customers compare options",
    ],
  },
  {
    client: "Australian Hospitality & Club Venues",
    meta: "Confidential Agency Work · Website Management & Local SEO",
    platform: "Under NDA",
    items: [
      "4+ years managing live websites for Australian clubs and hospitality venues",
      "Event, dining and promotion pages kept accurate and up to date",
      "Local SEO and page updates delivered to agency standards and deadlines",
      "Agency and venue names stay confidential",
    ],
  },
];

const steps = [
  ["Fit call (10 minutes)", "We look at your website, your goals and whether we're a good fit. No pitch deck, no pressure."],
  ["Audit & plan (week 1)", "I review your site, secure access and backups, and send a clear written plan with priorities and a fixed price."],
  ["Ongoing care (monthly)", "Work starts on agreed priorities. You get updates on time and a monthly report showing what changed and what's next."],
];

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#business`,
    name: "Haven Vertex",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/og-image.png`,
    description: seo.pages[0].description,
    email: "hello@havenvertex.com",
    founder: { "@type": "Person", name: "Nina Ricci Y. Madrona", jobTitle: "Founder, Website Designer & SEO Specialist" },
    areaServed: ["Australia", "United Kingdom", "United States", "Canada", "Netherlands"].map((name) => ({ "@type": "Country", name })),
    sameAs: ["https://www.linkedin.com/company/haven-vertex"],
    knowsAbout: ["Website design", "Website redesign", "Website maintenance", "Local SEO", "On-page SEO", "Technical SEO", "AI SEO", "Generative Engine Optimisation (GEO)", "Answer Engine Optimisation (AEO)", "WordPress", "Wix Studio", "Squarespace", "Shopify", "Duda"],
    serviceType: ["Website Design", "Website Redesign", "Website Management", "Local SEO", "On-Page SEO", "Technical SEO", "AI Search Optimisation"],
  };

  return (
    <div className="pv">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        tall
        eyebrow="Websites · Website Care · SEO & AI Search"
        title="Your website, handled properly."
        accent="handled properly."
        intro="Design, ongoing care and SEO for Google and AI search, for established businesses and boutique agencies. One senior specialist. No account managers, no ticket queues, no guesswork."
        footnote={<span>Working with businesses in Australia, the UK, the US, Canada and the Netherlands.</span>}
      >
        <BookLink className="hv-pill" />
        <Link to="/services" className="hv-pill hv-pill-ghost">View services &amp; packages</Link>
      </PageHero>

      <section className="pv-trust" aria-label="Experience and platforms">
        <div className="container pv-trust-in">
          <p className="pv-trust-label">12+ years in digital · 5+ years with Australian businesses and agencies</p>
          <ul className="pv-plats">{platforms.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="pv-clients">Selected clients: <b>Satellite Solar</b> · <b>TT New Energy</b></p>
        </div>
      </section>

      <section className="pv-sec" aria-labelledby="h-standard">
        <div className="container">
          <SectionHead
            id="h-standard"
            eyebrow="The Haven Vertex Standard"
            title="Most websites don't fail at launch. They fail quietly, afterwards."
            lead="Prices go stale. Forms stop sending. Pages slow down. Nobody owns it, so it costs you enquiries you never see."
          />
          <div className="pv-compare" role="table" aria-label="The usual way compared with the Haven Vertex Standard">
            <div className="pv-crow pv-chead" role="row"><div role="columnheader">The usual way</div><div role="columnheader">The Haven Vertex Standard</div></div>
            {compare.map(([a, b]) => (
              <div key={a} className="pv-crow" role="row"><div role="cell">{a}</div><div role="cell">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="pv-sec pv-sec-tint" aria-labelledby="h-services">
        <div className="container">
          <SectionHead id="h-services" eyebrow="Core services" title="Three services. Done thoroughly." />
          <div className="pv-cards">
            {pillars.map((p) => (
              <article key={p.title} className="pv-card">
                <span className="n">{p.n}</span>
                <h3 className="font-serif">{p.title}</h3>
                <p>{p.text}</p>
                <Ticks items={p.items} />
                {p.n === "01"
                  ? <a href="#work" className="pv-link">{p.link} →</a>
                  : <Link to="/services" className="pv-link">{p.link} →</Link>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="pv-sec pv-work-sec" aria-labelledby="h-work">
        <div className="container">
          <SectionHead
            id="h-work"
            eyebrow="Selected work"
            title="Real projects. Real businesses."
            lead="A few examples of the websites I design, manage and optimise."
          />
          <div className="pv-work">
            {work.map((w) => (
              <article key={w.client} className={`pv-wcard ${w.image ? "" : "pv-wcard-nda"}`}>
                <div className="pv-wshot">
                  {w.image
                    ? <img src={w.image} alt={w.alt} loading="lazy" decoding="async" width={1400} height={900} />
                    : <span aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>Confidential</span>}
                </div>
                <div className="pv-wbody">
                  <span className="pv-wplat">{w.platform}</span>
                  <h3 className="font-serif">{w.client}</h3>
                  <p className="pv-wmeta">{w.meta}</p>
                  <Ticks items={w.items} />
                  {w.url && <a href={w.url} target="_blank" rel="noopener noreferrer" className="pv-link">Visit live site ↗</a>}
                </div>
              </article>
            ))}
          </div>
          <p className="pv-wnote">
            Want to see more? I can walk you through additional layout demos or industry-specific samples during your <Link to="/contact" className="pv-link">10-minute fit call</Link>.
          </p>
        </div>
      </section>

      <section className="pv-sec pv-sec-tint" aria-labelledby="h-steps">
        <div className="container">
          <SectionHead id="h-steps" eyebrow="Onboarding" title="Getting started is simple." />
          <ol className="pv-steps">
            {steps.map(([t, p]) => (
              <li key={t}><h3 className="font-serif">{t}</h3><p>{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pv-sec" aria-labelledby="h-founder">
        <div className="container pv-founder">
          <div className="pv-quote">
            <b>One person, on purpose.</b>
            <span>No junior account managers. No agency bloat. No slow ticket queues.</span>
          </div>
          <div>
            <SectionHead id="h-founder" eyebrow="Founder spotlight" title="You work with me. Not a team you'll never meet." />
            <div className="pv-body mt-6">
              <p>I'm Nina Ricci Y. Madrona, founder of Haven Vertex. I've spent 12+ years in digital, including 4+ years behind the scenes at an Australian digital marketing agency, looking after websites for clubs, hospitality venues and renewable energy companies.</p>
              <p>Haven Vertex is deliberately small. I take on a limited number of clients so each one gets senior-level attention, fast turnaround and someone who remembers the details.</p>
            </div>
            <Link to="/about" className="pv-btn pv-btn-ghost mt-2">More about Nina</Link>
          </div>
        </div>
      </section>

      <section className="pv-sec pv-sec-tint" aria-labelledby="h-fit">
        <div className="container">
          <SectionHead id="h-fit" eyebrow="Qualification" title="Who I work best with" />
          <div className="pv-fit">
            <div>
              <h3 className="font-serif">A good fit if you:</h3>
              <Ticks items={[
                "Run an established business in hospitality, clubs, solar and renewable energy, health clinics or local trades",
                "Are a boutique agency that needs a reliable, white-label website specialist",
                "Value reliability and quality over the cheapest quote",
                "Have a monthly budget of $500+ for care, or $1,200+ for a website project",
              ]} />
            </div>
            <div className="pv-fit-no">
              <h3 className="font-serif">Probably not a fit if you:</h3>
              <Ticks items={[
                "Are looking solely for a personal executive assistant (day-to-day inbox, cold calling or calendar management)",
                "Want the lowest price above everything else",
                "Need a website by Friday with no content ready",
              ]} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's give your website the attention it deserves."
        text="Book a 10-minute fit call. You'll leave with a clear view of what your website needs, whether or not we work together."
        button="Book a fit call"
      />
    </div>
  );
};

export default Index;
