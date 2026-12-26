import SiteShell from "@/components/SiteShell";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <SiteShell title="Page not found | Zorbit Technology" description="This page does not exist.">
      <section className="page-head not-found">
        <div className="shell">
          <h1>This page is not here.</h1>
          <p>The address may be mistyped, or the page may have moved.</p>
          <div className="actions"><Link href="/" className="button button-primary">Go to the home page</Link><Link href="/work" className="button button-outline">See our work</Link></div>
        </div>
      </section>
    </SiteShell>
  );
}
