import { Link } from "react-router-dom";

const links = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/studio", label: "Explore Themes" },
  { to: "/contact", label: "Contact" },
];

const LINKEDIN_URL = "https://www.linkedin.com/company/haven-vertex";

export const Footer = () => (
  <footer className="pb-12 pt-4">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
      <div>
        <img src="/logo-horizontal.png" alt="Haven Vertex" className="h-16 w-auto mx-auto md:mx-0" />
        <p className="font-serif text-sm tracking-[0.12em] text-lavender-deep mt-2">Connect. Automate. Elevate.</p>
        <p className="text-xs text-muted-foreground mt-1">Website Design • Website Care • SEO &amp; AI Search</p>
        <p className="text-xs text-muted-foreground mt-1">Working with businesses in Australia, the UK, the US, Canada and the Netherlands.</p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="text-lavender-deep/70 hover:text-lavender-deep transition-smooth">{l.label}</Link>
        ))}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-lavender-deep/70 hover:text-lavender-deep transition-smooth">LinkedIn</a>
      </nav>
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Haven Vertex. All rights reserved.</p>
    </div>
  </footer>
);
