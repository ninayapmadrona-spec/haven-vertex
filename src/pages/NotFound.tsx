import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageHero } from "@/components/site/PageHero";
import { BookLink } from "@/components/site/Premium";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page not found | Haven Vertex";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [location.pathname]);

  return (
    <div className="pv">
      <PageHero eyebrow="404" title="This page has moved or doesn't exist." accent="doesn't exist." intro="Everything you need is a click away.">
        <Link to="/" className="hv-pill">Back to home</Link>
        <BookLink className="hv-pill hv-pill-ghost" />
      </PageHero>
    </div>
  );
};

export default NotFound;
