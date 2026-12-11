import { Link } from "react-router-dom";
import { PortfolioFan } from "./PortfolioFan";
import "./home.css";

const steps = [
  { k: "01 · Free 10-min call", t: "We have a quick chat", p: "Tell me what's bugging you about your site. No pressure and no hard sell." },
  { k: "02 · First week", t: "I tidy and connect", p: "Logins, backups and tracking set up safely, plus the first round of fixes." },
  { k: "03 · Every month", t: "It keeps getting better", p: "Steady updates and a short report, so you always know what changed." },
];

export const HomeWork = () => (
  <div className="hv">
    <section className="container border-t border-border py-14 lg:py-28" aria-labelledby="home-work-heading">
      <h2 id="home-work-heading" className="font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
        Recent <em style={{ fontStyle: "normal", opacity: 0.55 }}>work</em>
      </h2>
      <PortfolioFan />
      <p className="mt-8 text-muted-foreground">
        Swipe through, or see the full <Link to="/portfolio" className="font-semibold text-primary underline underline-offset-4">portfolio</Link>.
      </p>
    </section>

    <section className="container border-t border-border py-14 lg:py-28" aria-labelledby="home-process-heading">
      <h2 id="home-process-heading" className="font-serif text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">
        How we <em style={{ fontStyle: "normal", opacity: 0.55 }}>work</em> together
      </h2>
      <div className="hv-steps">
        {steps.map((s) => (
          <div key={s.k} className="hv-step">
            <span className="k">{s.k}</span>
            <h3 className="font-serif text-3xl">{s.t}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);
