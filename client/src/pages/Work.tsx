import ClosingCta from "@/components/ClosingCta";
import { Img } from "@/components/Img";
import SiteShell from "@/components/SiteShell";
import { dashboards, projects } from "@/data/work";
import { Link } from "wouter";

const ledger = { slug: "zorbit-ledger", name: "Zorbit Ledger", kind: "Stock, sales and debt software", cover: "/images/zorbit-ledger/02-dashboard.webp" };
const order = ["litremark", "iconium", "writers-support-services", "universal-skill-academy", "my-deen-companion", "topup-hub", "inventory-software"];
const work = [ledger, ...order.map((slug) => projects.find((project) => project.slug === slug)!)];

export default function Work() {
  return (
    <SiteShell title="Work | Zorbit Technology" description="Shop software, online stores, websites, apps and Power BI dashboards built by Zorbit Technology.">
      <section className="page-head"><div className="shell"><h1>Software, stores and dashboards we have built.</h1></div></section>

      <section className="section on-white">
        <div className="shell">
          <div className="work-grid">
            {work.map((project) => (
              <Link href={`/case-studies/${project.slug}`} key={project.slug} className="project">
                <span className="project-image"><Img src={project.cover} alt="" /></span>
                <h2>{project.name}</h2>
                <p>{project.kind}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-light" id="dashboards">
        <div className="shell">
          <h2>Power BI dashboards</h2>
          <p className="intro">Open any of these and try the filters yourself.</p>
          <div className="dashboards">
            {dashboards.map((item) => (
              <a href={item.href} target="_blank" rel="noreferrer" key={item.title} className="project">
                <span className="project-image"><Img src={item.image} alt="" /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta title="Have something like this in mind?" text="Tell us what you want it to do. We will ask a few questions, then send a scope and a clear price." />
    </SiteShell>
  );
}
