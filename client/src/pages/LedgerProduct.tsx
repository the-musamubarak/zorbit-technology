import ClosingCta from "@/components/ClosingCta";
import SiteShell from "@/components/SiteShell";
import Tour from "@/components/Tour";
import { compare, demoLogins, demoShots, faqs, features } from "@/data/ledger";
import { LEDGER_DEMO, WHATSAPP } from "@/data/site";
import { Link } from "wouter";

export default function LedgerProduct() {
  return (
    <SiteShell
      title="Zorbit Ledger | Stock, sales and debt software for shops"
      description="Track stock, sales, profit and customer debts, online or offline. Try the live demo with owner and staff logins."
    >
      <section className="page-head">
        <div className="shell head-split">
          <h1>Zorbit Ledger runs the books while you run the shop.</h1>
          <div>
            <p>Stock, sales, profit and customer debts. Use it online from any phone, or offline on one Windows computer.</p>
            <div className="actions">
              <a href={LEDGER_DEMO} target="_blank" rel="noreferrer" className="button button-primary">Try the live demo</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="button button-outline">Message us on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section on-white" id="tour">
        <div className="shell">
          <h2>Look around</h2>
          <Tour shots={demoShots} />
        </div>
      </section>

      <section className="section on-dark">
        <div className="shell split">
          <div>
            <h2>Log in and try it</h2>
            <p>Record a sale, add a debt, then see what your staff would see. It is a made-up shop, so nothing can go wrong and nothing is saved.</p>
            <div className="actions"><a href={LEDGER_DEMO} target="_blank" rel="noreferrer" className="button button-primary">Open the demo</a></div>
          </div>
          <div className="logins">
            {demoLogins.map(([who, email, password, about]) => (
              <div key={who}>
                <h3>{who}</h3>
                <p>{about}</p>
                <dl><dt>Email</dt><dd>{email}</dd><dt>Password</dt><dd>{password}</dd></dl>
              </div>
            ))}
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
      <ClosingCta title="Still running on paper or memory?" text="Tell us how you track stock, sales and debts today, and we will show you how it would work in Zorbit Ledger." />
    </SiteShell>
  );
}
