/** Zorbit Ledger: in-depth SUMC case study. Reuses the About/Founder page shell. */
import { ArrowLeft, ArrowUpRight, Check, Network } from "lucide-react";
import { useEffect } from "react";

const IMG = "/images/zorbit-ledger";
const WHATSAPP = "https://wa.me/message/46GKY26SZUWDL1";

const facts = [
  ["CLIENT", "Alhaji Usman, SUMC Security Doors"],
  ["LOCATION", "Panteka, Kaduna, Nigeria"],
  ["TRADE", "Security doors and wallpaper"],
  ["BEFORE", "Manual paper records"],
  ["AFTER", "Zorbit Ledger, running offline"],
  ["PLATFORM", "Windows desktop app"],
];

const pains = [
  ["Stock you cannot trust", "To know how many of a particular door are left, someone has to count or add up pages of entries. Deliveries and sales written late, or not at all, mean the book and the shelf slowly stop matching."],
  ["Arithmetic errors", "Totals worked out by hand on every sale invite small mistakes. On items priced from tens to hundreds of thousands of naira, one slip can cost more than a day's profit."],
  ["Debts that live in memory", "Credit sales are the easiest money to lose. A debt book makes it hard to see the total owed, how old each balance is, or what has been part-paid."],
  ["Profit is a guess", "Sales are easy to see on paper. Profit needs the cost of every item compared with its selling price, so the owner knows how much came in but not how much he actually made."],
  ["No accountability", "Anyone can write in a book, in any handwriting, and entries can be changed. Cost prices are visible to whoever holds the book, and it is hard to tell who made which sale."],
  ["Slow, unreliable reports", "A monthly summary means hours of adding up. Best sellers and slow movers stay hidden, so restocking is done by habit instead of evidence."],
  ["One fragile book", "A single physical book can be damaged by water, lost, misplaced or altered. If it goes missing, so does the memory of the business."],
  ["Constant background worry", "The hardest cost is not on any page: the owner cannot step away without wondering what is being written, what is being missed and what is being forgotten."],
];

const compare = [
  ["Knowing what is in stock", "Count by hand or flip through pages and trust the last tally", "Live quantity on every product, with an alert when an item reaches its reorder level"],
  ["Working out a sale", "Totals added up by hand on every sale", "Totals and balances calculated automatically; price adjustable per sale"],
  ["Money owed by customers", "Debts in a notebook and in the owner's memory", "A debtor list showing amount paid, amount outstanding and who made the sale"],
  ["Knowing the profit", "Needs cost and selling price compared by hand, so it is rarely known", "Estimated profit or loss on the dashboard, and profit by product in reports"],
  ["Staff accountability", "Entries in anyone's handwriting, hard to check, and cost prices visible to whoever holds the book", "Every sale tied to a staff account; sales by staff; cost prices hidden from staff"],
  ["Finding a record", "Turning pages and hoping the entry was written", "Search products by name, brand or SKU and customers by name, phone or email"],
  ["Reports", "Hours of adding up at month end, if done at all", "Reports for any date range, daily or monthly trends, exports to CSV"],
  ["Returns and corrections", "Crossed-out lines and notes in the margin", "Returns recorded with reasons, and net revenue and profit shown after returns"],
  ["Risk to the records", "One physical book that can be damaged, lost or altered", "Typed, searchable records inside the system instead of a single fragile book"],
  ["Deciding what to reorder", "Guesswork and habit", "Best sellers and the low-stock list show what to buy next"],
];

const features = [
  ["Live dashboard", "Sales, receivables, low-stock items, stock value and estimated profit or loss for the day on one screen."],
  ["Products with photos", "A visual catalogue with price, cost (admin only), category and stock for every product, searchable by name, brand or SKU."],
  ["Fast sales entry", "Pick a product, set the price, record the amount paid. The system works out the balance due and updates stock instantly."],
  ["Categories per product line", "Each category collects the right details for that type of product, and new lines such as wallpaper can be added."],
  ["Supplier purchases", "Stock arriving from suppliers is recorded and added to inventory automatically, with a full history."],
  ["Customers and debtors", "See who owes what, how much has been paid, and mark balances paid as customers settle them."],
  ["Returns and receipts", "Returns are recorded with reasons and reflected in net revenue and profit, and sales keep a receipt trail."],
  ["Reports and exports", "Any date range, daily or monthly trends, revenue by category, profit by product and receivables aging, exportable to CSV."],
  ["Owner and staff roles", "The owner controls accounts. Staff can sell and look up stock without seeing cost prices."],
];

const shots = [
  ["01-login.png", "Zorbit Ledger login screen", "Secure sign-in", "Every person signs in with their own account. Accounts are created by the owner from Manage Users, so only people he approves can open the system, and every action is tied to a name."],
  ["02-dashboard.png", "Zorbit Ledger dashboard with sales, receivables, stock alerts and profit", "Dashboard: the whole shop in one glance", "Today's sales, outstanding receivables, low-stock items, the value of the stock on the shelf and estimated profit or loss for the day, with recent sales, best sellers this week and sales by staff member underneath."],
  ["03-new-sale.png", "Zorbit Ledger new sale screen with product search and cart", "Recording a sale", "Search the catalogue, build the cart, choose the customer and payment method and enter the amount paid. The total and the balance due are worked out automatically, and stock drops the moment the sale is completed."],
  ["04-products.png", "Zorbit Ledger product catalogue with photos, prices and stock levels", "Product catalogue with photos", "Each door has its photo, selling price, cost price (visible to the admin only), category and quantity in stock. Search by name, brand or SKU, or filter to show only items running low."],
  ["05-categories.png", "Zorbit Ledger category management screen", "Categories that match the trade", "Fire, glass, interior, kitchen, security, sliding and steel doors, each collecting the details that matter for that type. New categories can be added for other product lines, so wallpaper can be tracked beside the doors."],
  ["06-purchases.png", "Zorbit Ledger purchases screen with supplier purchase history", "Purchases from suppliers", "When stock arrives, the purchase is recorded against the supplier and the quantities are added to inventory in the same step. A full purchase history and a supplier list are kept."],
  ["07-customers.png", "Zorbit Ledger customers screen listing debtors and unpaid balances", "Customers and debtors", "The handwritten debt book became a live list: who owes what, how much has been paid, who made the sale and when, with one click to mark a balance fully paid."],
  ["08-reports.png", "Zorbit Ledger reports with revenue by category, best sellers, profit by product and receivables aging", "Reports that answer real questions", "Revenue by category, best sellers, profit by product and receivables aging for any date range, plus returns and the reasons for them. Sales, returns and aging can be exported to CSV for Excel."],
  ["09-users.png", "Zorbit Ledger manage users screen", "Owner and staff access", "The admin adds staff accounts, promotes or deactivates users and controls who can administer the store."],
];

const day = [
  ["Open the shop, open the dashboard", "Before the first customer arrives, the owner sees yesterday's activity, what is outstanding and which items are running low. No books are opened."],
  ["Make a sale", "Staff search the product, add it to the cart, choose the customer and payment method and enter the amount paid. The total and any balance are calculated and stock reduces automatically."],
  ["Sell on credit without losing track", "If the customer pays part now, the rest is recorded as an unpaid balance against their name, ready to be collected and marked paid later."],
  ["Receive new stock", "When a delivery arrives, it is recorded as a purchase from the supplier and the quantities go straight into inventory."],
  ["Close the day with certainty", "The dashboard shows the day's sales, estimated profit and sales by staff member. The owner knows how the day went in seconds, not after an evening of adding up."],
  ["Plan the week with real numbers", "Reports show best sellers, profit by product and ageing debts, so reordering and collections are based on evidence."],
];

const peace = [
  ["I know what is in my shop", "Stock is a number on the screen that moves with every sale and delivery, not a figure someone remembers or a count that takes a day."],
  ["I know who owes me", "Every unpaid balance has a name, an amount and a date. Money owed stops being a worry at the back of the mind."],
  ["I know what I really made", "Estimated profit and loss are shown for the day, and profit by product shows which items actually earn their place on the shelf."],
  ["I know what my staff are doing", "Each sale is linked to the person who made it. Staff sign in with their own accounts and do not see cost prices."],
  ["No internet, no problem", "The system runs on the shop's own computer. No network, no data bundle, no waiting for a website to load and no sale lost to a bad connection."],
  ["My records belong to me", "There is no cloud subscription and no outside company holding the shop's numbers. The data stays in the shop."],
];

const decisions = [
  ["Offline first", "Unreliable internet is part of everyday life, so the app never depends on it. Everything is stored in a local database on the shop's computer."],
  ["Roles for owner and staff", "The first account created becomes the admin, who adds staff accounts. Cost prices are hidden from staff, and the checks are enforced in the application's back end, not just hidden on screen."],
  ["Secure sign-in", "Passwords are stored only as hashes and never as readable text. The owner can deactivate an account instantly."],
  ["Stock that updates itself", "Sales reduce stock and purchases increase it automatically, so the numbers on screen match the shelf without anyone counting."],
  ["Flexible categories", "Doors, wallpaper and any future product line need different details. Categories define what is collected for each, so data stays consistent without forcing every product into one form."],
  ["Simple enough to learn in a day", "A clear sidebar, large buttons and plain language follow the shop's routine, so staff do not need training in software."],
];

const faqs = [
  ["Does Zorbit Ledger need internet?", "No. It runs on your own computer and stores everything in a local database, so you can record sales and check stock with no connection."],
  ["Who is it for?", "Shops and small businesses that sell physical products and often sell on credit, and that currently rely on notebooks, memory or scattered spreadsheets."],
  ["Can I sell on credit and track debts?", "Yes. Part-payments are recorded against the customer, and the Customers screen lists every unpaid balance until it is marked paid."],
  ["Can staff see my cost prices?", "No. Staff accounts can sell and look up stock, but cost prices and profit figures are visible to admins only."],
  ["Can I track more than one product line?", "Yes. You create categories for each line and choose which details each one collects. SUMC uses door categories, and a line such as wallpaper can be added the same way."],
  ["Can I get my data into Excel?", "Yes. Sales, returns and receivables aging can be exported to CSV, which Excel opens directly."],
  ["How is it delivered?", "As a Windows installer you run on the shop's computer. Contact us to talk through your setup."],
];

export default function LedgerCaseStudy() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Zorbit Ledger Case Study: From Paper to an Offline Inventory System | Zorbit Technology";
    return () => { document.title = previous; };
  }, []);

  return <div className="about-page ledger-page">
    <header className="subpage-header"><a className="brand" href="/"><img className="brand-mark" src="/images/logo-mark.png" alt="Zorbit Technology logo" /><span><b>ZORBIT</b><small>TECHNOLOGY</small></span></a><nav className="subpage-nav"><a href="/">Home</a><a href="/#work">Work</a><a href="/#contact">Contact <ArrowUpRight size={14} /></a></nav></header>
    <main>
      <section className="about-page-hero section-shell"><div className="subpage-nodefield" aria-hidden="true"><i /><i /><i /><i /><i /><b /><b /><b /></div><div className="page-return"><ArrowLeft size={15} /><a href="/#work">Back to portfolio</a></div><span className="section-index">CASE STUDY / ZORBIT LEDGER</span><div className="about-page-intro"><h1>From paper ledgers<br /><span>to peace of mind.</span></h1><p>Alhaji Usman runs a security doors and wallpaper shop in Panteka, Kaduna. Stock, sales and customer debts were kept on paper. Today he opens one desktop app and sees what is in the shop, what sold, what profit was made and who still owes him money, with no internet needed.</p></div><div className="about-page-signal"><Network size={21} /><span>Inventory control · Debt tracking · Profit reporting · Offline</span></div></section>

      <section className="ledger-section section-shell"><div className="ledger-facts">{facts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><nav className="ledger-toc" aria-label="On this page">{[["#client", "The client"], ["#problem", "The problem"], ["#compare", "Paper vs Ledger"], ["#solution", "The solution"], ["#screens", "The screens"], ["#day", "A day with it"], ["#peace", "Peace of mind"], ["#faq", "FAQ"]].map(([href, label]) => <a href={href} key={href}>{label}</a>)}</nav></section>

      <section className="company-story section-shell" id="client"><div className="story-rule"><span>THE CLIENT</span><b>01</b></div><div className="company-story-grid"><div><h2>A busy shop with<br /><span>high-value stock.</span></h2></div><div className="company-story-copy"><p>Alhaji Usman's shop in Panteka, Kaduna sells security doors and wallpaper. Doors are not small purchases: in the system's catalogue, prices run from ₦58,000 for a steel door up to ₦250,000 for a double door. Every unit that is miscounted, mispriced or sold on credit and forgotten is real money.</p><p>Until now the business ran on manual paper records for stock, sales and what customers owed. Paper depends on memory and on every entry being written correctly, and the more products, customers and staff are involved, the harder that becomes to guarantee.</p><p>We set the design goals from the start: a tool the team can learn in a day, that works without internet or a monthly subscription, and that lets the owner see the whole business on one screen instead of piecing it together from paper.</p></div></div></section>

      <section className="company-story section-shell" id="problem"><div className="story-rule"><span>THE PROBLEM</span><b>02</b></div><div className="company-story-grid"><div><h2>Paper fails quietly,<br /><span>and the owner pays.</span></h2></div><div className="company-story-copy"><p>Paper is cheap and familiar, which is why businesses stay with it long after it stops working. Its failures are silent: a wrong total, a missing line or an unrecorded debt does not announce itself. It shows up weeks later as money that cannot be explained.</p></div></div><div className="ledger-cards ledger-pains">{pains.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="ledger-section section-shell" id="compare"><div className="principles-heading"><span className="section-index">PAPER VS LEDGER / 03</span><h2>The same daily jobs,<br /><span>done two ways.</span></h2></div><div className="ledger-table-wrap"><table className="ledger-table"><thead><tr><th>Everyday job</th><th>On paper</th><th>With Zorbit Ledger</th></tr></thead><tbody>{compare.map(([job, paper, ledger]) => <tr key={job}><th scope="row">{job}</th><td>{paper}</td><td>{ledger}</td></tr>)}</tbody></table></div></section>

      <section className="company-story section-shell" id="solution"><div className="story-rule"><span>THE SOLUTION</span><b>04</b></div><div className="company-story-grid"><div><h2>Everything the shop<br /><span>did on paper, in one place.</span></h2></div><div className="company-story-copy"><p>Zorbit Ledger is a desktop application that installs on the shop's own Windows computer and keeps all of its data in a local database. There is no subscription, no cloud account to manage and no internet needed to make a sale. The screens follow the way the shop actually works: record a sale, receive stock, check what a customer owes, read the day's numbers.</p></div></div><div className="ledger-cards">{features.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="principles-section section-shell" id="screens" style={{ display: "block" }}><div className="principles-heading"><span className="section-index">A CLOSER LOOK / 05</span><h2>The system<br /><span>in use.</span></h2></div><div className="ledger-shots">{shots.map(([file, alt, title, text], index) => <figure key={file}><a href={`${IMG}/${file}`} target="_blank" rel="noreferrer"><img src={`${IMG}/${file}`} alt={alt} loading="lazy" /></a><figcaption><span>SCREEN {index + 1} / {shots.length}</span><h3>{title}</h3><p>{text}</p></figcaption></figure>)}</div></section>

      <section className="company-story section-shell" id="day"><div className="story-rule"><span>A DAY WITH IT</span><b>06</b></div><div className="company-story-grid"><div><h2>How the daily<br /><span>routine changed.</span></h2></div><div className="company-story-copy"><ol className="ledger-steps">{day.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></div></div></section>

      <section className="ledger-section section-shell ledger-peace" id="peace"><div className="principles-heading"><span className="section-index">PEACE OF MIND / 07</span><h2>What it gives<br /><span>the owner.</span></h2></div><p className="ledger-lede">Features matter, but the real change is how it feels to own the business.</p><div className="ledger-cards">{peace.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><p className="ledger-pullquote">The goal was simple: the owner can leave the counter and still know exactly how the business is doing.</p></section>

      <section className="company-story section-shell"><div className="story-rule"><span>DESIGN DECISIONS</span><b>08</b></div><div className="company-story-grid"><div><h2>Built for a small<br /><span>business in Nigeria.</span></h2></div><div className="company-story-copy"><ol className="ledger-steps">{decisions.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol><div className="company-metrics">{["Electron", "React", "TypeScript", "SQLite"].map((tool) => <div key={tool}><strong>BUILT WITH</strong><span>{tool}</span></div>)}</div></div></div></section>

      <section className="ledger-section section-shell" id="faq"><div className="principles-heading"><span className="section-index">QUESTIONS / 09</span><h2>Common<br /><span>questions.</span></h2></div><div className="ledger-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

      <section className="company-cta section-shell"><div><span className="section-index">NEXT MOVE</span><h2>Still running on<br /><em>paper or memory?</em></h2></div><div><p>Tell us how your business tracks stock, sales and debts today, and we will show you how Zorbit Ledger could fit.</p><a className="button button-primary" href={WHATSAPP} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={17} /></a><a className="button button-ghost ledger-cta-secondary" href="/#contact">Send a project brief</a></div></section>
    </main>
    <footer className="subpage-footer section-shell"><a className="brand" href="/"><img className="brand-mark" src="/images/logo-mark.png" alt="Zorbit Technology logo" /><span><b>ZORBIT</b><small>TECHNOLOGY</small></span></a><span>© 2026 Zorbit Technology · Serving clients nationwide</span><a href="/#contact">Start a conversation <Check size={15} /></a></footer>
  </div>;
}
