import { Link } from "react-router-dom";
import { whoIHelp } from "@/lib/homeContent";
import "./home.css";

/** Meet Nina + who I help. Short, personal and crawlable. */
export const HomeIntro = () => (
  <section className="hv hv-meet py-14 lg:py-24 bg-lavender-soft" aria-labelledby="home-who-heading">
    <div className="container grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <p className="hv-eyebrow hv-eyebrow-ink">{whoIHelp.eyebrow}</p>
        <h2 id="home-who-heading" className="max-w-[18ch] font-serif text-4xl leading-[1.05] text-balance lg:text-5xl">{whoIHelp.heading}</h2>
        {whoIHelp.intro.map((p) => (
          <p key={p.slice(0, 20)} className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">{p}</p>
        ))}
        <p className="mt-6">
          <Link to="/about" className="font-semibold text-primary underline underline-offset-4">More about me</Link>
        </p>
      </div>
      <div>
        <h3 className="hv-meet-h font-mono">{whoIHelp.groupsHeading}</h3>
        <ul className="hv-meet-list">
          {whoIHelp.groups.map((g) => (
            <li key={g.title}>
              <b className="font-serif">{g.title}</b>
              <span>{g.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
