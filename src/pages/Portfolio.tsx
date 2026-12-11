import { Link } from "react-router-dom";
import { aboutExtra } from "@/lib/homeContent";
import { caseStudies } from "@/lib/portfolioContent";
import { PageHero, PillLink } from "@/components/site/PageHero";
import "@/components/site/home.css";

const dayToDay: [string, string, string][] = [
  ["Website content and updates", "New pages, images, menus, events and prices published on WordPress, Wix and Squarespace sites and kept current.", "Website care"],
  ["WordPress builds and on-page SEO", "WordPress sites built from scratch, with keyword research and on-page SEO.", "Design & SEO"],
  ["Landing pages", "Landing pages designed and tuned to turn visitors into enquiries.", "Design"],
  ["Google Business Profile", "Business listings kept accurate and active so local customers find the right details.", "Local SEO"],
]

const PortfolioPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Recent Projects & Experience"
        accent="& Experience"
        intro="Managing and maintaining business websites across multiple industries. Samples available on request."
      >
        <PillLink href="/contact">Book a 10-minute fit call</PillLink>
      </PageHero>

      <section className="hv pb-20 pt-4 lg:pb-24" aria-labelledby="client-work">
        <div className="container">
          <h2 id="client-work" className="font-serif text-3xl lg:text-4xl text-balance">Selected Client Work</h2>
          <div className="hv-work">
            {caseStudies.map((c) => (
              <article key={c.client} className="hv-case">
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="hv-shot" aria-label={`Visit ${c.client} website`}>
                  <img src={c.image} alt={c.imageAlt} loading="lazy" width={1400} />
                </a>
                <div className="hv-meta"><span>{c.sector} · {c.platform}</span><a href={c.url} target="_blank" rel="noopener noreferrer">Visit site ↗</a></div>
                <h3 className="font-serif text-3xl">{c.client}</h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{c.summary}</p>
                <ul className="list-disc space-y-1.5 pl-5 text-sm">
                  {c.work.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm italic text-muted-foreground">More project samples are available on request.</p>
        </div>
      </section>

      <section className="hv pb-20 lg:pb-24" aria-labelledby="day-to-day">
        <div className="container">
          <h2 id="day-to-day" className="font-serif text-3xl lg:text-4xl text-balance">Day-to-day work I've handled</h2>
          <p className="mt-3 max-w-[62ch] text-muted-foreground">12+ years of hands-on website work for business owners and agencies.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dayToDay.map(([t, p, tag]) => (
              <article key={t} className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender-deep">{tag}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="container max-w-4xl">
          <h2 className="font-serif text-3xl lg:text-4xl text-balance">Industries I've Supported</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {aboutExtra.industries.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft">
                <h3 className="font-sans font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-muted-foreground">
            Want to see how this could work for your business? Explore the{" "}
            <Link to="/services" className="font-semibold text-lavender-deep underline underline-offset-4">services and packages</Link> or{" "}
            <Link to="/contact" className="font-semibold text-lavender-deep underline underline-offset-4">request project samples</Link>.
          </p>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;
