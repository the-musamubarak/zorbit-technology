import ClosingCta from "@/components/ClosingCta";
import { Img } from "@/components/Img";
import SiteShell from "@/components/SiteShell";
import { compare, faqs, features, shots } from "@/data/ledger";
import { WHATSAPP } from "@/data/site";
import { useState } from "react";
import { Link } from "wouter";

const tour = shots.slice(1);
const tabs = ["Dashboard", "New sale", "Products", "Categories", "Purchases", "Customers", "Reports", "Staff access"];

export default function LedgerProduct() {
  const [active, setActive] = useState(0);
  const [file, alt, title, text] = tour[active];

  return (
    <SiteShell
      title="Zorbit Ledger | Offline stock, sales and debt software for shops"
      description="Desktop software for Nigerian shops. Track stock, sales, profit and customer debts on one Windows computer, with no internet and no subscription."
    >
      <section className="page-head">
        <div className="shell head-split">
          <h1>Zorbit Ledger runs the books while you run the shop.</h1>
          <div>
            <p>Stock, sales, profit and customer debts on one Windows computer. No internet and no subscription.</p>
            <div className="actions">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="button button-primary">Ask for a demo on WhatsApp</a>
              <a href="#tour" className="button button-outline">See the screens</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-white" id="tour">
        <div className="shell">
          <h2>Look around</h2>
          <div className="tour">
            <div className="tour-tabs" role="group" aria-label="Zorbit Ledger screens">
              {tour.map((shot, index) => (
                <button type="button" key={shot[0]} aria-pressed={index === active} onClick={() => setActive(index)}>{tabs[index]}</button>
              ))}
            </div>
            <figure aria-live="polite">
              <Img key={file} src={`/images/zorbit-ledger/${file}`} alt={alt} className="screen" eager />
              <figcaption><b>{title}.</b> {text}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section on-light">
        <div className="shell">
          <h2>What it does</h2>
          <dl className="facts-grid">
            {features.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <h2>The same jobs, on paper and in Ledger</h2>
          <table className="compare">
            <thead><tr><th scope="col">Job</th><th scope="col">On paper</th><th scope="col">In Zorbit Ledger</th></tr></thead>
            <tbody>
              {compare.map(([job, paper, screen]) => (
                <tr key={job}><th scope="row">{job}</th><td data-label="On paper">{paper}</td><td data-label="In Zorbit Ledger">{screen}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="aside-line">See it in a working shop: <Link href="/case-studies/zorbit-ledger">how Alhaji Usman moved off paper</Link></p>
        </div>
      </section>

      <section className="section on-light">
        <div className="shell split">
          <h2>Questions shop owners ask</h2>
          <div className="faqs">
            {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>
      <ClosingCta title="Still running on paper or memory?" text="Tell us how you track stock, sales and debts today, and we will show you how Zorbit Ledger could fit." />
    </SiteShell>
  );
}
