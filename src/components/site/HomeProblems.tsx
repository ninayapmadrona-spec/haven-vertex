import { useState } from "react";
import { Link } from "react-router-dom";
import { openCalendly, useCalendly } from "@/lib/calendly";
import { useFinalCtaContact } from "@/lib/sanity/hooks";
import "./home.css";

type Seg = { id: string; tab: string; stat: string; probs: [string, string][] };

const SEGS: Seg[] = [
  {
    id: "owners", tab: "Business owners",
    stat: "Around 1 in 4 small business owners say marketing is too complex, or they simply don't have the time.",
    probs: [
      ["No time to update the website", "Send me the change. It's live within a business day."],
      ["Not sure what to fix first", "I find the few things that matter most, then I do them."],
      ["Juggling several freelancers", "One dependable person for your website, content and admin."],
    ],
  },
  {
    id: "food", tab: "Restaurants & cafés",
    stat: "More than half of mobile visitors leave a page that takes over 3 seconds to load.",
    probs: [
      ["The menu is an old PDF", "A real menu page that matches what you're serving today."],
      ["The site is slow on phones", "Speed and mobile fixes, so hungry people don't give up."],
      ["Booking is hard to find", "One clear button to book or order, seconds after landing."],
    ],
  },
  {
    id: "clubs", tab: "Clubs & RSLs",
    stat: "Volunteer club admins put in around 14 unpaid hours a week.",
    probs: [
      ["Volunteers spend their nights on the website", "I take the updates, so your volunteers can focus on members."],
      ["Events and results are out of date", "Weekly updates, so members check the site first."],
      ["News is scattered everywhere", "Your site, newsletter and socials all say the same thing."],
    ],
  },
  {
    id: "clinics", tab: "Clinics",
    stat: "Nearly 60% of people visiting healthcare websites are on a phone.",
    probs: [
      ["Patients can't see how to book", "The same clear booking button on every page."],
      ["The site is fiddly on a phone", "A clean mobile layout with big, easy buttons."],
      ["Hours, location and parking are unclear", "Everything people need before they arrive, in one place."],
    ],
  },
  {
    id: "shops", tab: "Small shops",
    stat: "48% of small business owners say they lack the time to look after a website.",
    probs: [
      ["Locals can't find you on Google", "Local SEO, so people nearby find your shop first."],
      ["Products and prices are out of date", "New products, photos and prices uploaded fast."],
      ["No time for posts and emails", "Graphics, posts and newsletters made and scheduled for you."],
    ],
  },
];

export const HomeProblems = () => {
  const [i, setI] = useState(0);
  useCalendly();
  const { content: contact } = useFinalCtaContact();
  const url = contact.calendlyUrl;

  return (
    <section className="hv hv-problems container py-14 lg:py-24" aria-labelledby="home-problems-heading">
      <p className="hv-eyebrow">Sound familiar?</p>
      <h2 id="home-problems-heading" className="max-w-[20ch] text-balance font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
        The website problems that <em style={{ fontStyle: "normal", opacity: 0.55 }}>cost you customers</em>.
      </h2>
      <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">Pick your business. Here's what usually goes wrong, and how I fix it.</p>

      <div className="hv-ptabs" role="tablist" aria-label="Type of business">
        {SEGS.map((s, k) => (
          <button key={s.id} type="button" role="tab" id={`pt-${s.id}`} aria-selected={k === i} aria-controls={`pp-${s.id}`} onClick={() => setI(k)}>{s.tab}</button>
        ))}
      </div>

      {SEGS.map((s, k) => (
        <div key={s.id} id={`pp-${s.id}`} role="tabpanel" aria-labelledby={`pt-${s.id}`} hidden={k !== i} className="hv-ppanel">
          <div className="hv-pgrid">
            <div className="hv-phead"><span>The problem</span><span>How I fix it</span></div>
            {s.probs.map(([p, f], n) => (
              <div key={p} className="hv-prow" style={{ ["--n" as string]: n }}>
                <h3 className="font-serif">{p}</h3>
                <p>{f}</p>
              </div>
            ))}
          </div>
          <p className="hv-pstat">{s.stat}</p>
        </div>
      ))}

      <div className="hv-pcta">
        <a href={url} onClick={openCalendly(url)} target="_blank" rel="noopener noreferrer" className="hv-pill">Book a free call</a>
        <Link to="/services" className="font-semibold text-primary underline underline-offset-4">See services and prices</Link>
      </div>
      <p className="hv-psrc">
        Figures from <a href="https://www.owner.com/blog/common-restaurant-website-mistakes" target="_blank" rel="noopener noreferrer">Owner.com</a>, <a href="https://www.brightlocal.com/research/smb-report-who-owns-marketing/" target="_blank" rel="noopener noreferrer">BrightLocal</a>, <a href="https://unlockhealth.com/?p=3937" target="_blank" rel="noopener noreferrer">Unlock Health</a>, <a href="https://tidyhq.com/blog/sport-administration-is-broken" target="_blank" rel="noopener noreferrer">TidyHQ</a> and <a href="https://smallbusinessmajority.org/sites/default/files/research-reports/small-businesses-face-obstacles-opportunities-growing-online-presence.pdf" target="_blank" rel="noopener noreferrer">Small Business Majority</a>. Some are US studies.
      </p>
    </section>
  );
};
