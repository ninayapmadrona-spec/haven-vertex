import { useState } from "react";
import { Link } from "react-router-dom";
import { setViewMode } from "@/lib/viewMode";
import "./home.css";

const items = [
  { big: "WEB", title: "Website care", tag: "Updates · fixes · speed · backups", head: ["A website that stays ", "fresh", " and fast."], text: "New prices, photos, events and pages go live quickly. Every month I check links, forms, speed and backups, so problems get fixed before customers notice.", chips: ["Wix", "Squarespace", "WordPress", "Duda"] },
  { big: "SEO", title: "Get found on Google", tag: "SEO · local search · reports", head: ["Show up when locals ", "search", " for you."], text: "On-page and local SEO on every page I touch, plus a short monthly report in plain English so you can see what's working.", chips: ["On-page SEO", "Local SEO", "Search Console", "GA4"] },
  { big: "AUTO", title: "Bookings & enquiries", tag: "Forms · emails · CRM", head: ["Enquiries that ", "answer", " themselves."], text: "Forms, booking links, welcome emails and CRM steps connected, so every enquiry gets a reply and nothing slips through.", chips: ["Forms", "Booking", "Email", "CRM"] },
  { big: "POST", title: "Content & social", tag: "Blogs · graphics · newsletters", head: ["Content that ", "sounds", " like you."], text: "Blog posts, newsletters, Canva graphics and social posts made to match your brand and published on a steady rhythm.", chips: ["Blog", "Newsletter", "Canva", "Social"] },
  { big: "VA", title: "Admin support", tag: "Inbox · calendar · research", head: ["An extra pair of ", "capable", " hands."], text: "Inbox, scheduling, research and the small jobs that eat your day, handled during hours that overlap with yours.", chips: ["Inbox", "Calendar", "Research", "Admin"] },
];

export const HomeServices = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="hv container py-14 lg:py-28" aria-labelledby="home-services-heading">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <p className="hv-eyebrow hv-eyebrow-ink">What I do</p>
          <h2 id="home-services-heading" className="max-w-[14ch] text-balance font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
            What I take <em style={{ fontStyle: "normal", opacity: 0.55 }}>off your plate</em>.
          </h2>
        </div>
        <p className="max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          You don't need a big agency. You need someone dependable who knows your site, replies quickly and fixes things before customers notice. That's me: website management and maintenance for WordPress, Wix, Squarespace and Duda, plus SEO, content and admin support.
        </p>
      </div>

      <div className="hv-accs">
        {items.map((s, k) => {
          const isOpen = open === k;
          return (
            <div key={s.title} className="hv-acc" data-open={isOpen}>
              <button type="button" aria-expanded={isOpen} aria-controls={`hv-acc-${k}`} onClick={() => setOpen(isOpen ? null : k)}>
                <span className="hv-acc-t font-serif">{s.title}</span>
                <span className="hv-acc-tag">{s.tag}</span>
                <span className="hv-acc-big font-serif" aria-hidden="true">{s.big}</span>
              </button>
              <div id={`hv-acc-${k}`} className="hv-acc-body" role="region" aria-label={s.title}>
                <div>
                  <h3 className="font-serif">{s.head[0]}<em style={{ fontStyle: "normal", opacity: 0.7 }}>{s.head[1]}</em>{s.head[2]}</h3>
                  <p>{s.text}</p>
                  <div className="hv-chips">{s.chips.map((c) => <span key={c}>{c}</span>)}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hv-svc-foot">
        <Link to="/services" className="font-semibold text-primary underline underline-offset-4">See packages and prices</Link>
        <Link to="/kiosk" className="hv-kiosk-link" onClick={() => setViewMode("kiosk")}>
          <span><b>Prefer tapping?</b> Build your plan on the kiosk and see the price as you go.</span>
          <i aria-hidden="true">→</i>
        </Link>
      </div>
    </section>
  );
};
