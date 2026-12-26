import { EMAIL, WHATSAPP } from "@/data/site";
import { Menu, X } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

const links = [
  ["/zorbit-ledger", "Zorbit Ledger"],
  ["/work", "Work"],
  ["/about", "About"],
] as const;

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Zorbit Technology, home">
      <img src="/images/logo-mark.webp" alt="" width={40} height={40} />
      <span>Zorbit <span>Technology</span></span>
    </Link>
  );
}

function setMeta(selector: string, attribute: string, value: string) {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

type Props = { title: string; description: string; children: ReactNode };

export default function SiteShell({ title, description, children }: Props) {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const url = `https://www.zorbittechnology.com.ng${location}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [title, description, location]);

  // The page renders after load, so the browser cannot find #anchors by itself.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-row">
          <Brand />
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={location === href ? "page" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <a href="/#contact" className="button button-primary" onClick={() => setOpen(false)}>Start a project</a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="shell footer-row">
          <div>
            <Brand />
            <p>A CAC-registered technology company serving clients across Nigeria and remotely.</p>
          </div>
          <nav aria-label="Footer">
            {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            <a href="/#contact">Contact</a>
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <small>© {new Date().getFullYear()} Zorbit Technology</small>
        </div>
      </footer>
    </>
  );
}
