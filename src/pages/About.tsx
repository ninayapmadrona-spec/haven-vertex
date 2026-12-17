import { PageHero } from "@/components/site/PageHero";
import { BookLink, CtaBand, SectionHead, Ticks } from "@/components/site/Premium";

const stack: [string, string][] = [
  ["Website platforms", "WordPress (Elementor, Divi, Gutenberg), Wix Studio, Squarespace, Shopify, Duda, WooCommerce"],
  ["E-commerce & marketplaces", "Shopify, WooCommerce and Etsy: product listings, store updates and shop SEO"],
  ["SEO & analytics", "Google Search Console, Google Analytics 4, Ahrefs, Semrush, Moz, Google Business Profile"],
  ["Forms, email & CRM", "GoHighLevel, Mailchimp, MailerLite, booking and form integrations"],
  ["Design & content", "Canva, CapCut, custom HTML and CSS"],
];

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nina Ricci Yap",
  jobTitle: "Founder, Website Designer & SEO Specialist",
  url: "https://www.havenvertex.com/about",
  email: "hello@havenvertex.com",
  worksFor: { "@type": "Organization", name: "Haven Vertex", url: "https://www.havenvertex.com/" },
  knowsAbout: ["Website design", "Website maintenance", "Local SEO", "Technical SEO", "AI search optimisation"],
};

const AboutPage = () => (
  <div className="pv">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
    <PageHero
      eyebrow="About Haven Vertex"
      title="Senior website care, from one dedicated specialist."
      accent="one dedicated specialist."
      intro="I'm Nina Ricci Yap. For 12+ years I've designed, managed and improved websites for businesses that can't afford for theirs to go wrong."
    >
      <BookLink className="hv-pill" />
    </PageHero>

    <section className="pv-sec" aria-labelledby="h-journey">
      <div className="container pv-2col">
        <SectionHead id="h-journey" eyebrow="My journey" title="12+ years of learning how websites actually work for a business" />
        <div className="pv-body">
          <p>I started out working directly with business owners, keeping their websites, content and online systems running. That gave me a habit I've never lost: I look at a website the way an owner does, judging it by the enquiries and bookings it brings in, not by how it looks in a portfolio.</p>
          <p>In 2022 I launched my own practice. Over time the work narrowed to the part I do best and enjoy most: designing websites, looking after them properly and helping them get found on Google and in AI search. Haven Vertex is the result.</p>
        </div>
      </div>
    </section>

    <section className="pv-sec pv-sec-tint" aria-labelledby="h-agency">
      <div className="container pv-2col">
        <SectionHead id="h-agency" eyebrow="Behind the scenes" title="Inside an Australian digital marketing agency since 2021" />
        <div className="pv-body">
          <p>Since 2021 I've worked behind the scenes for an Australian digital marketing agency. I manage websites and content for clubs, hospitality venues and local businesses across the country. The agency and its clients stay confidential, but the experience shows in my work:</p>
          <Ticks items={[
            "Working to agency standards, deadlines and brand guidelines",
            "Managing many live websites at once without dropping details",
            "Knowing what Australian customers expect from a venue, club or local business online",
          ]} />
          <p className="mt-6">I've also built and managed websites for renewable energy companies, including Satellite Solar and TT New Energy.</p>
        </div>
      </div>
    </section>

    <section className="pv-sec" aria-labelledby="h-solo">
      <div className="container pv-2col">
        <SectionHead id="h-solo" eyebrow="Why I work solo" title="One person, on purpose" lead="Haven Vertex is small by design, and that's why it works." />
        <ul className="pv-points">
          <li><b>Faster.</b> Your request goes straight to the person doing the work. No briefing chain, no queue.</li>
          <li><b>Cleaner.</b> One person knows your website inside out, so changes are consistent and nothing gets lost in handovers.</li>
          <li><b>Accountable.</b> If something is wrong, you know exactly who will fix it. That's me.</li>
          <li><b>Limited by choice.</b> I take on a set number of clients, so every website gets proper attention. When I'm full, I'll tell you.</li>
        </ul>
      </div>
    </section>

    <section className="pv-sec pv-sec-tint" aria-labelledby="h-stack">
      <div className="container">
        <SectionHead id="h-stack" eyebrow="Tech stack" title="The tools I work with" />
        <dl className="pv-stack">
          {stack.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>

    <CtaBand
      title="Let's see if we're a good fit."
      text="A 10-minute call is enough to tell whether I'm the right person for your website."
      button="Book a fit call"
    />
  </div>
);

export default AboutPage;
