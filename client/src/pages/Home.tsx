import { Img } from "@/components/Img";
import InquiryForm from "@/components/InquiryForm";
import PaperToScreen from "@/components/PaperToScreen";
import SiteShell from "@/components/SiteShell";
import { EMAIL, LEDGER_DEMO, WHATSAPP } from "@/data/site";
import { projects } from "@/data/work";
import { Link } from "wouter";

const questions = [
  { question: "Who owes me?", answer: "Every part-payment is kept against the customer's name until you mark it paid.", image: "/images/zorbit-ledger/crop-debtors.webp", alt: "Debtors list showing the total outstanding and one customer's balance" },
  { question: "What did I make today?", answer: "Estimated profit and loss are worked out from cost and selling price as you sell.", image: "/images/zorbit-ledger/crop-profit.webp", alt: "Today's estimated profit and loss" },
  { question: "What is running out?", answer: "Stock drops with each sale, and items at their reorder level are counted for you.", image: "/images/zorbit-ledger/crop-low-stock.webp", alt: "Low stock card showing eight items at or below reorder level" },
];

const services = [
  ["Business software", "Desktop and web applications for stock, sales, records and payments."],
  ["Online stores and websites", "Storefronts, company sites and portfolios that work well on a phone."],
  ["Data and dashboards", "Power BI reports and data models that show the numbers behind a decision."],
  ["Research and training", "Data reports and policy briefs, plus hands-on Python, SQL and Power BI teaching."],
];

const process = [
  ["Tell us the problem", "Send a short brief or a WhatsApp message. We ask questions before we suggest anything."],
  ["Agree the scope and price", "You get a written scope and one clear price before any work begins."],
  ["See it as it is built", "We share working versions, so you can correct us early."],
  ["Launch and learn it", "We put it live and show you and your team how to use it."],
];

const testimonials = [
  { name: "Ibrahim Musa", role: "Phones and accessories store owner, Kaduna State", quote: "The inventory software developed for us helped bring more structure to how we track our products and records. The team listened to our requirements and made adjustments where necessary. It has made day-to-day management much easier.", href: "/case-studies/inventory-software" },
  { name: "Dr. Nwonkolo Nwabunne", role: "Owner, Writers Support Services, Texas, USA", quote: "They took time to understand what I actually needed and delivered a professional website that clearly represents my business.", href: "/case-studies/writers-support-services" },
  { name: "Musa Abdulaziz Adaba", role: "Author and businessman, Abuja", quote: "What stood out about the Universal Skill Academy website is how clearly it speaks to different people at once.", href: "/case-studies/universal-skill-academy" },
];

const more = ["my-deen-companion", "writers-support-services", "universal-skill-academy", "topup-hub"]
  .map((slug) => projects.find((project) => project.slug === slug)!);

export default function Home() {
  return (
    <SiteShell
      title="Zorbit Technology | Shop software, online stores and dashboards"
      description="Zorbit Ledger tracks stock, sales, profit and customer debts, online or offline. Zorbit Technology also builds online stores, websites, apps and Power BI dashboards in Nigeria."
    >
      <section className="hero">
        <div className="shell">
          <h1><span>Close the notebook.</span> <span>See your whole shop.</span></h1>
          <div className="hero-lede">
            <p>Zorbit Ledger keeps your stock, sales, profit and customer debts in one place. Use it online from any phone, or offline on one Windows computer.</p>
            <div className="actions">
              <a href={LEDGER_DEMO} target="_blank" rel="noreferrer" className="button button-primary">Try the live demo</a>
              <Link href="/zorbit-ledger" className="button button-outline">See Zorbit Ledger</Link>
            </div>
          </div>
          <PaperToScreen />
        </div>
      </section>

      <section className="section on-white" id="ledger">
        <div className="shell">
          <h2>Zorbit Ledger comes in two versions.</h2>
          <p className="intro">The same shop book, online or offline. Choose by how your shop works.</p>
          <div className="versions">
            <article>
              <div className="version-shot">
                <Img src="/images/ledger-online/today.webp" alt="Online Ledger on a computer, with the day's sales, profit and debts" />
                <Img src="/images/ledger-online/phone-receipt.webp" alt="Online Ledger on a phone, with a sale recorded and a WhatsApp receipt ready to send" />
              </div>
              <h3>Ledger Online</h3>
              <p>For owners who want to see the shop from anywhere, and staff who sell on their phones.</p>
              <dl>
                <div><dt>Works on</dt><dd>Any phone or computer</dd></div>
                <div><dt>Internet</dt><dd>Needed</dd></div>
                <div><dt>Staff</dt><dd>Several people can sell at once, each on their own device</dd></div>
                <div><dt>To start</dt><dd>Log in on a website, with nothing to install</dd></div>
              </dl>
              <a href={LEDGER_DEMO} target="_blank" rel="noreferrer" className="button button-primary">Try the live demo</a>
            </article>
            <article>
              <div className="version-shot offline">
                <Img src="/images/ledger-online/sell.webp" alt="Recording a sale on a computer, with one carton of noodles, two loose pieces and a mudu of beans" />
              </div>
              <h3>Ledger Offline</h3>
              <p>For shops with poor network, or owners who want the records kept in the shop.</p>
              <dl>
                <div><dt>Works on</dt><dd>One Windows computer</dd></div>
                <div><dt>Internet</dt><dd>Not needed, except to send WhatsApp messages</dd></div>
                <div><dt>Staff</dt><dd>Everyone shares the computer, each with their own login</dd></div>
                <div><dt>To start</dt><dd>We help you install it on the shop's computer</dd></div>
              </dl>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="button button-dark">Ask for the offline version</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section on-light">
        <div className="shell">
          <h2>Three questions to answer before you lock up.</h2>
          <div className="questions">
            {questions.map((item) => (
              <article key={item.question}>
                <div><h3>{item.question}</h3><p>{item.answer}</p></div>
                <Img src={item.image} alt={item.alt} />
              </article>
            ))}
          </div>
          <p className="aside-line">Alhaji Usman moved his security doors shop in Kaduna from paper to Zorbit Ledger. <Link href="/case-studies/zorbit-ledger">Read how the shop changed</Link></p>
        </div>
      </section>

      <section className="section on-white" id="work">
        <div className="shell">
          <h2>We also build for other kinds of business.</h2>
          <Link href="/case-studies/litremark" className="feature">
            <div className="feature-shots">
              <Img src="/images/litremark/landing.webp" alt="Litremark opening page, with tankers moving along a map of Nigerian highways" />
              <Img src="/images/litremark/phone.webp" alt="Litremark dashboard on a phone" />
            </div>
            <div className="feature-copy">
              <h3>Litremark</h3>
              <p>Software for companies that haul petroleum products. It follows each tanker on a 3D map and shows how much fuel went missing on the way.</p>
              <span className="link-text">See how Litremark works</span>
            </div>
          </Link>
          <Link href="/case-studies/iconium" className="feature">
            <div className="feature-shots">
              <Img src="/images/iconium-home.webp" alt="ICONIUM online store home page" />
              <Img src="/images/iconium-mobile.webp" alt="ICONIUM on a phone" />
            </div>
            <div className="feature-copy">
              <h3>ICONIUM</h3>
              <p>An online gadget store with search, cart, wishlist and order tracking, delivering to all 36 states and the FCT.</p>
              <span className="link-text">Read the ICONIUM story</span>
            </div>
          </Link>
          <div className="project-row">
            {more.map((project) => (
              <Link href={`/case-studies/${project.slug}`} key={project.slug} className="project">
                <span className="project-image"><Img src={project.cover} alt="" /></span>
                <h3>{project.name}</h3>
                <p>{project.kind}</p>
              </Link>
            ))}
          </div>
          <Link href="/work" className="button button-dark">See all work and dashboards</Link>
        </div>
      </section>

      <section className="section on-dark" id="services">
        <div className="shell split">
          <h2>What you can hire us for</h2>
          <dl className="services">
            {services.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section on-light">
        <div className="shell">
          <h2>How a project runs</h2>
          <ol className="process">
            {process.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section on-white">
        <div className="shell">
          <h2>From people we have built for</h2>
          <div className="quotes">
            {testimonials.map((item) => (
              <figure key={item.name}>
                <blockquote>{item.quote}</blockquote>
                <figcaption><b>{item.name}</b><span>{item.role}</span><Link href={item.href}>Read the project</Link></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-dark" id="contact">
        <div className="shell split">
          <div className="contact-copy">
            <h2>Tell us what is slowing you down.</h2>
            <p>Send a brief and we will reply within 24 hours. For a faster answer, use WhatsApp.</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <InquiryForm />
        </div>
      </section>
    </SiteShell>
  );
}
