import { Link } from "react-router-dom";
import { openCalendly, useCalendly } from "@/lib/calendly";
import { useFinalCtaContact } from "@/lib/sanity/hooks";
import { PageHero, PillLink } from "./PageHero";

export const HomeHero = () => {
  useCalendly();
  const { content: contact } = useFinalCtaContact();
  const url = contact.calendlyUrl;
  return (
    <PageHero
      tall
      eyebrow="Connect. Automate. Elevate."
      srPrefix="Website management and virtual marketing assistance: "
      title="Too busy to look after your website?"
      accent="look after your website?"
      intro="Hand it to me. I keep your site fresh, easy to find on Google and ready for bookings, so you can get back to running your club, café, clinic or shop."
      note="Real person. Real care."
      footnote={<><span>12+ years online</span><span>Clubs, hospitality &amp; solar</span><span>You deal with me directly</span></>}
    >
      <PillLink href={url} onClick={openCalendly(url)} newTab>Book a free 10-min call</PillLink>
      <Link to="/portfolio" className="hv-pill hv-pill-ghost">See my work</Link>
    </PageHero>
  );
};
