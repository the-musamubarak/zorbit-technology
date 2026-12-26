import ClosingCta from "@/components/ClosingCta";
import { Img } from "@/components/Img";
import SiteShell from "@/components/SiteShell";

const certifications = ["Microsoft Power BI Data Analyst", "Google Data Analytics", "Microsoft Full-Stack Developer", "NITDA Data Analytics Associate"];

export default function AboutUs() {
  return (
    <SiteShell title="About | Zorbit Technology" description="Zorbit Technology is a CAC-registered company founded in 2024 by Musa Mubarak Abdulaziz, building software, stores and dashboards for businesses in Nigeria.">
      <section className="page-head"><div className="shell head-split"><h1>We make technology a small business can actually use.</h1><p>Zorbit Technology was founded in 2024 and is registered with the CAC. We work with shops, growing companies, institutions and individuals across Nigeria and remotely.</p></div></section>

      <section className="section on-white">
        <div className="shell split">
          <h2>What we believe</h2>
          <div className="prose">
            <p>A website should earn trust. A dashboard should improve a decision. An application should make a task easier. If it does not, it is not finished.</p>
            <p>We start with the problem you want to solve, not the tool we would like to use. Then we build something your team can learn quickly and keep using after we hand it over.</p>
          </div>
        </div>
      </section>

      <section className="section on-light" id="founder">
        <div className="shell founder">
          <Img src="/images/founder-portrait.webp" alt="Musa Mubarak Abdulaziz, founder of Zorbit Technology" />
          <div className="prose">
            <h2>Musa Mubarak Abdulaziz</h2>
            <p className="role">Founder and CEO</p>
            <p>Musa works across data analytics, Power BI, websites and applications. He studied Physics and Electronics at the Air Force Institute of Technology (AFIT), Kaduna, and approaches software the same way: observe the problem, understand the moving parts, then build a response that works in the real world.</p>
            <p>Outside client work he teaches Python at Aptech Kaduna. It shapes how he builds. If a system can be explained simply enough to teach, it is simple enough to trust.</p>
            <h3>Certifications</h3>
            <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
      <ClosingCta title="Work with us" text="Tell us what you are trying to make easier, and we will take it from there." />
    </SiteShell>
  );
}
