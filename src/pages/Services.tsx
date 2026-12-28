import { PageHero } from "@/components/site/PageHero";
import { BookLink, CtaBand, SectionHead, Ticks } from "@/components/site/Premium";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const tiers = [
  {
    name: "Essential Website Care", price: "$500", lead: "For businesses that need their website accurate, secure and running smoothly.",
    items: [
      "Content updates: text, images, prices, menus, events and team changes",
      "Platform, plugin and app updates with backups before every change",
      "Monthly health check: speed, forms, broken links and security",
      "Uptime monitoring and issue fixes",
      "On-page SEO applied to every page I update",
      "Simple edits: usually within a few hours, always the same business day",
      "Technical fixes: within 2–3 business days",
      "Monthly report",
    ],
    best: "One website that needs a dependable owner.", cta: "Start with Essential Care",
  },
  {
    name: "Growth & Local SEO Retainer", price: "$950", lead: "For businesses that want to be found locally, on Google and in AI search, and turn more visitors into enquiries.", featured: true,
    items: [
      "Everything in Essential Website Care",
      "Monthly keyword research and optimisation of priority pages",
      "Two new SEO pages or articles a month (service, location or blog)",
      "Google Business Profile updates and local listing consistency",
      "Directory listings and citations on trusted business directories",
      "AI search optimisation (GEO & AEO): structured data, FAQ content and clear answers for ChatGPT, Gemini and Perplexity",
      "Google Search Console and GA4 tracking, with ranking and traffic reporting",
      "Conversion improvements on key pages: calls to action, forms and booking paths",
      "Priority turnaround: your requests go ahead of Essential Care requests",
      "Quarterly strategy call",
    ],
    best: "Clinics, trades, venues and solar businesses competing in local search.", cta: "Choose Growth & SEO",
  },
  {
    name: "Full Digital & Agency Partner", price: "$1,500", lead: "For multi-site businesses and boutique agencies that need a senior website specialist on call.",
    items: [
      "Everything in the Growth & Local SEO Retainer",
      "Care for up to three websites, or white-label delivery for your agency's clients",
      "One new landing page or campaign page a month",
      "Shopify, Etsy and e-commerce store care",
      "Top priority: urgent issues are looked at first, ahead of all other requests",
      "Monthly planning call to set priorities",
      "Client-ready reporting under your agency's brand, if required",
    ],
    best: "Agencies, groups and businesses with several sites or brands.", cta: "Talk about a partnership",
  },
];

const faqs: [string, string][] = [
  ["How fast are updates done?", "Simple edits, like text, photos, prices or events, are usually done within a few hours, and always the same business day. Technical issues, like errors, broken forms or plugin problems, can take 2–3 business days to fix properly. If something will take longer, I'll tell you straight away. Growth and Partner requests are prioritised."],
  ["Can I rely on you for my daily and monthly edits?", "Yes, that's exactly what the care plans are for. You send a request, I confirm I have it, and it's done within the timeframes above. Monthly checks are scheduled in advance, so small problems are fixed before they become late edits or missed enquiries. You're never left wondering whether your message was seen."],
  ["Do you take on too many clients?", "No. I only take on as many clients as I can look after properly, so I'm never overbooked. Before we start, the 10-minute fit call is how we check that what you need matches the time I have, for your sake and mine. That's why replies and edits stay quick: you're working with someone who has room for you, not waiting in a queue."],
  ["Can you work in my time zone?", "Yes. I work with businesses in Australia, the UK, the US, Canada and the Netherlands. My working day overlaps with yours, and I reply to messages within one business day at most."],
  ["Is there a lock-in contract?", "No. Retainers run month to month with 14 days' notice to cancel. If you commit to 6 months, you save 10%."],
  ["What access do you need, and is it safe?", "I ask for a user account on your website platform and tools, never your personal login. Access is recorded in a secure document and handed back in full if we stop working together. Backups are taken before any major change."],
  ["What if I need more than my plan covers?", "I'll tell you before doing any extra work and send a fixed quote. Nothing is added to your invoice without your approval. Once we're working together, related digital support such as email newsletters, landing pages, CRM updates or marketing graphics can be added to your retainer too."],
  ["How do I pay?", "Retainers are invoiced monthly in advance. Projects are 50% to book and 50% on launch. My preferred way to be paid is by Wise. You get local bank details in your own currency (USD, AUD, GBP, CAD or EUR), so it works like a normal bank transfer from your own bank, and you don't need a Wise account. If another option suits you better, just ask and we'll find one that works for both of us."],
];

const ServicesPage = () => {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div className="pv">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        eyebrow="Services & packages"
        title="Services & packages"
        accent="packages"
        intro="Flat monthly retainers and fixed-price projects. You know what you're getting, what it costs and when it will be done."
      >
        <BookLink className="hv-pill" />
      </PageHero>

      <section className="pv-sec" aria-labelledby="h-overview">
        <div className="container pv-2col">
          <SectionHead
            id="h-overview"
            eyebrow="Retainers"
            title="Ongoing care, priced by outcome"
            lead="A website is never finished. Each retainer covers a clear set of deliverables every month, with set response times and a monthly report. No timesheets, no surprise invoices."
          />
          <div>
            <p className="mb-4 font-semibold text-ink">Every plan includes:</p>
            <Ticks items={[
              "Direct access to me, with no account managers in between",
              "Secure, documented access to your website and tools",
              "Monthly backups, updates and a technical health check",
              "A plain-English monthly report: what changed, what's next",
            ]} />
          </div>
        </div>
      </section>

      <section className="pv-sec pv-sec-tint" aria-labelledby="h-tiers" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <h2 id="h-tiers" className="sr-only">Monthly retainers</h2>
          <div className="pv-cards" style={{ marginTop: 0 }}>
            {tiers.map((t) => (
              <article key={t.name} className={`pv-card pv-tier ${t.featured ? "pv-tier-feat" : ""}`}>
                {t.featured && <span className="pv-tag">Most popular</span>}
                <h3 className="font-serif">{t.name}</h3>
                <p className="price"><small>Starting at</small>{t.price} <span>USD / month</span></p>
                <p>{t.lead}</p>
                <Ticks items={t.items} />
                <p className="best"><b>Best for:</b> {t.best}</p>
                <BookLink>{t.cta}</BookLink>
              </article>
            ))}
          </div>
          <p className="pv-small">
            <b>Fair use:</b> Each retainer is scoped to a set of deliverables. Larger projects, such as a new section or a site rebuild, are quoted separately and agreed before any work starts.
          </p>
        </div>
      </section>

      <section className="pv-sec" aria-labelledby="h-design">
        <div className="container grid gap-6">
          <div className="pv-split">
            <div>
              <p className="pv-eyebrow">One-off project</p>
              <h2 id="h-design" className="pv-h2 font-serif">Custom website design &amp; redesign</h2>
              <p className="price">Starting at $1,200 USD<small>One-off project</small></p>
              <p className="pv-lead">A website designed around your customers and built to be easy to manage afterwards.</p>
              <p className="pv-small">Larger sites and online stores are quoted after the fit call.</p>
            </div>
            <div className="grid gap-6">
              <Ticks items={[
                "Up to 4 pages, designed and built on your chosen platform",
                "Mobile-first layout in your brand colours and fonts",
                "Enquiry forms, booking and email tools connected and tested",
                "On-page SEO, Search Console and GA4 set up at launch",
                "Two rounds of revisions",
                "Typical timeline: 3–4 weeks from content approval",
                "50% deposit to book, 50% on launch",
              ]} />
              <div><BookLink>Discuss your project</BookLink></div>
            </div>
          </div>

          <div className="pv-split">
            <div>
              <p className="pv-eyebrow">Start here</p>
              <h2 className="pv-h2 font-serif">One-off Website &amp; SEO Audit</h2>
              <p className="price">$350 USD<small>Credited toward any project or first retainer month booked within 30 days</small></p>
              <p className="pv-lead">Not ready for a retainer? Start with a clear diagnosis. I review your website and send a prioritised action plan you can use with or without me.</p>
            </div>
            <div className="grid gap-6">
              <Ticks items={[
                "Speed, mobile and technical health review",
                "On-page, technical and local SEO review of your key pages",
                "AI search readiness check: structured data and how clearly your site answers customer questions",
                "Enquiry path review: forms, calls to action and booking",
                "A written report with the top 10 fixes, ranked by impact",
                "Delivered within 5 business days",
              ]} />
              <div><BookLink className="pv-btn pv-btn-ghost">Book an audit</BookLink></div>
            </div>
          </div>
        </div>
      </section>

      <section className="pv-sec pv-sec-tint" aria-labelledby="h-faq">
        <div className="container max-w-3xl">
          <SectionHead id="h-faq" eyebrow="FAQs" title="Before you book" />
          <Accordion type="single" collapsible className="mt-8 w-full">
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`f${i}`}>
                <AccordionTrigger className="text-left text-lg font-semibold text-ink">{q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBand
        title="Not sure which package fits?"
        text="Book a 10-minute fit call. I'll look at your website and recommend the right starting point."
      />
    </div>
  );
};

export default ServicesPage;
