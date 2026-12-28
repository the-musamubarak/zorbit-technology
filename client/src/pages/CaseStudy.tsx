import ClosingCta from "@/components/ClosingCta";
import { Img } from "@/components/Img";
import SiteShell from "@/components/SiteShell";
import { projects } from "@/data/work";
import { Link, useParams } from "wouter";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const study = projects.find((project) => project.slug === slug);
  if (!study) return <NotFound />;

  const images = study.images ?? [{ src: study.cover, alt: `${study.name} home page` }];
  const isPhone = ["topup-hub", "my-deen-companion"].includes(study.slug);

  return (
    <SiteShell title={`${study.name} | Zorbit Technology`} description={study.intro}>
      <section className="page-head">
        <div className="shell">
          <Link href="/work" className="back">All work</Link>
          <div className="head-split">
            <h1>{study.title}</h1>
            <div>
              <p>{study.intro}</p>
              {study.liveUrl && <div className="actions"><a className="button button-primary" href={study.liveUrl} target="_blank" rel="noreferrer">{study.liveLabel}</a></div>}
            </div>
          </div>
        </div>
      </section>

      <section className="section on-white">
        <div className={`shell gallery${isPhone ? " is-phone" : ""}${study.slug === "iconium" ? " is-mixed" : ""}`}>
          {images.map((image, index) => <Img key={image.src} src={image.src} alt={image.alt} className="screen" eager={index === 0} />)}
        </div>
        {study.details && <div className="shell gallery details">{study.details.map((image) => <Img key={image.src} src={image.src} alt={image.alt} className="screen" />)}</div>}
      </section>

      <section className="section on-light">
        <div className="shell story">
          <div><h2>The problem</h2><p>{study.problem}</p></div>
          <div><h2>What we built</h2><p>{study.approach}</p><ul>{study.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
          <div><h2>What changed</h2><p>{study.result}</p></div>
        </div>
      </section>
      <ClosingCta title="Have something similar to build?" text="Tell us what you want it to do. We will ask a few questions, then send a scope and a clear price." />
    </SiteShell>
  );
}
