import ClosingCta from "@/components/ClosingCta";
import { Img } from "@/components/Img";
import SiteShell from "@/components/SiteShell";
import Tour from "@/components/Tour";
import { day, decisions, facts, pains, peace, shots } from "@/data/ledger";
import { Link } from "wouter";

/** SUMC Security Doors: the client story behind Zorbit Ledger. Product detail lives on /zorbit-ledger. */
export default function LedgerCaseStudy() {
  return (
    <SiteShell
      title="Zorbit Ledger case study: from paper to an offline system | Zorbit Technology"
      description="How a security doors shop in Panteka, Kaduna moved its stock, sales and customer debts from paper to Zorbit Ledger."
    >
      <section className="page-head">
        <div className="shell">
          <Link href="/work" className="back">All work</Link>
          <div className="head-split">
            <h1>From paper ledgers to peace of mind.</h1>
            <p>Alhaji Usman runs a security doors and wallpaper shop in Panteka, Kaduna. Stock, sales and customer debts were kept on paper. Today he opens one desktop app and sees what is in the shop, what sold and who still owes him money.</p>
          </div>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <Img src="/images/zorbit-ledger/02-dashboard.webp" alt="Zorbit Ledger dashboard for SUMC Security Doors" className="screen" eager />
          <dl className="fact-strip">{facts.map(([name, value]) => <div key={name}><dt>{name.charAt(0) + name.slice(1).toLowerCase()}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section on-light">
        <div className="shell split">
          <h2>A busy shop with high-value stock</h2>
          <div className="prose">
            <p>Doors are not small purchases: in the system's catalogue, prices run from ₦58,000 for a steel door up to ₦250,000 for a double door. Every unit that is miscounted, mispriced or sold on credit and forgotten is real money.</p>
            <p>We set the design goals from the start: a tool the team can learn in a day, that works without internet or a monthly subscription, and that lets the owner see the whole business on one screen instead of piecing it together from paper.</p>
          </div>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <h2>Paper fails quietly, and the owner pays</h2>
          <dl className="facts-grid">{pains.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section on-dark">
        <div className="shell split">
          <h2>A day with Zorbit Ledger</h2>
          <ol className="day">{day.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <h2>The screens they use</h2>
          <Tour shots={shots.slice(1)} />
        </div>
      </section>

      <section className="section on-light">
        <div className="shell">
          <h2>What it gives the owner</h2>
          <dl className="facts-grid">{peace.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <h2>Built for a small business in Nigeria</h2>
          <dl className="facts-grid">{decisions.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          <p className="aside-line">Built with Electron, React, TypeScript and SQLite. <Link href="/zorbit-ledger">See what Zorbit Ledger does today, and try the demo</Link></p>
        </div>
      </section>
      <ClosingCta title="Could this work in your shop?" text="Tell us what you sell and how you keep records now. We will show you what the move would look like." />
    </SiteShell>
  );
}
