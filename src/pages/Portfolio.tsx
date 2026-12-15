import { Link } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { BookLink, CtaBand, SectionHead, Ticks } from "@/components/site/Premium";
import { caseStudies } from "@/lib/portfolioContent";

const industries: [string, string][] = [
  ["Renewable energy", "Websites for solar and battery businesses, including Satellite Solar and TT New Energy."],
  ["Hospitality & clubs", "Events, menus, dining and booking information for Australian clubs and venues, kept accurate week to week."],
  ["Boutique agencies", "White-label website management and SEO delivered to agency standards, under your brand."],
];

const Lock = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

const PortfolioPage = () => (
  <div className="pv">
    <PageHero
      eyebrow="Portfolio"
      title="Selected work"
      accent="work"
      intro="A closer look at the websites I design, manage and optimise for established businesses."
    >
      <BookLink className="hv-pill" />
    </PageHero>

    <section className="pv-sec" aria-labelledby="h-cases">
      <div className="container">
        <SectionHead
          id="h-cases"
          eyebrow="Client work"
          title="Real projects. Real businesses."
          lead="What I delivered for each client, in plain terms."
        />
        <div className="pv-cases">
          {caseStudies.map((c, i) => (
            <article key={c.client} className={`pv-case ${i % 2 ? "pv-case-flip" : ""} ${c.image ? "" : "pv-case-nda"}`}>
              <div className="pv-case-shot">
                {c.image ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${c.client} website`}>
                    <img src={c.image} alt={c.imageAlt} loading="lazy" decoding="async" width={1400} height={900} />
                  </a>
                ) : (
                  <span><Lock />Confidential</span>
                )}
              </div>
              <div className="pv-case-body">
                <span className="pv-wplat">{c.platform}</span>
                <h3 className="font-serif">{c.client}</h3>
                <p className="pv-wmeta">{c.meta}</p>
                <p className="pv-case-sum">{c.summary}</p>
                <Ticks items={[...c.highlights, ...(c.more ?? [])]} />
                {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="pv-link">Visit live site ↗</a>}
              </div>
            </article>
          ))}
        </div>
        <p className="pv-wnote">
          Want to see more? I can walk you through additional layout demos or industry-specific samples during your <Link to="/contact" className="pv-link">10-minute fit call</Link>.
        </p>
      </div>
    </section>

    <section className="pv-sec pv-sec-tint" aria-labelledby="h-industries">
      <div className="container">
        <SectionHead id="h-industries" eyebrow="Industries" title="Where I do my best work" />
        <div className="pv-cards">
          {industries.map(([t, p]) => (
            <article key={t} className="pv-card">
              <h3 className="font-serif">{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/services" className="pv-btn pv-btn-ghost">View services &amp; packages</Link>
          <BookLink />
        </div>
      </div>
    </section>

    <CtaBand
      title="Your website could be next."
      text="Book a 10-minute fit call. I'll look at your website and tell you honestly where I'd start."
      button="Book a fit call"
    />
  </div>
);

export default PortfolioPage;
