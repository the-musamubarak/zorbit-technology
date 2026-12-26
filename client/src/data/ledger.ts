import type { Shot } from "@/components/Tour";

/** Zorbit Ledger copy, shared by the product page and the SUMC case study. */

/** The demo opens only a made-up shop in the visitor's own browser. */
export const demoLogins = [
  ["Owner", "owner@example.com", "ledger-owner", "Sees profit, cost prices, reports and staff."],
  ["Staff", "staff@example.com", "ledger-staff", "Sells and records payments, without seeing cost prices or profit."],
];

const online = (file: string) => `/images/ledger-online/${file}.webp`;
export const demoShots: Shot[] = [
  { tab: "Today", src: online("today"), alt: "Zorbit Ledger Today page with sales, money received, profit and debts", title: "The whole day on one page", text: "What sold, what was paid, today's profit and who owes you, with goods that are running low." },
  { tab: "Sell", src: online("sell"), alt: "A sale with one carton of noodles, two loose packs and a mudu of beans", title: "Sell a carton, a few pieces, or both", text: "Stock is counted in pieces, so opening a carton never confuses the numbers." },
  { tab: "IMEI numbers", src: online("phone-imei"), phone: true, alt: "Payment page on a phone, with the IMEI of the phone being sold", title: "Every phone has its number", text: "The IMEI goes on the sale, so a warranty claim takes one search to check." },
  { tab: "WhatsApp receipts", src: online("phone-receipt"), phone: true, alt: "A recorded sale with a button to send the receipt on WhatsApp", title: "Send the receipt on WhatsApp", text: "The goods, amount paid and balance are already typed out." },
  { tab: "Debts", src: online("phone-debts"), phone: true, alt: "Debts page listing who owes, how much and for how long", title: "Know who owes you", text: "Each debt shows its age and part payments, with a WhatsApp reminder ready to send." },
  { tab: "Expiry dates", src: online("phone-expiry"), phone: true, alt: "List of goods that have expired or expire soon", title: "Sell it before it expires", text: "Ledger warns you 30 days ahead." },
  { tab: "Products", src: online("phone-products"), phone: true, alt: "Product list with piece prices, carton prices and expiry dates", title: "Prices and stock in your pocket", text: "Each product shows its piece price, carton price, stock left and expiry date." },
  { tab: "Reports", src: online("reports"), alt: "Reports page with three months of sales, profit and top products", title: "Reports for any dates", text: "Sales, profit, best sellers and returned goods, with downloads for Excel." },
];
export const facts = [
  ["CLIENT", "Alhaji Usman, SUMC Security Doors"],
  ["LOCATION", "Panteka, Kaduna, Nigeria"],
  ["TRADE", "Security doors and wallpaper"],
  ["BEFORE", "Manual paper records"],
  ["AFTER", "Zorbit Ledger, running offline"],
  ["PLATFORM", "Windows desktop app"],
];

export const pains = [
  ["Stock you cannot trust", "To know how many of a particular door are left, someone has to count or add up pages of entries. Deliveries and sales written late, or not at all, mean the book and the shelf slowly stop matching."],
  ["Arithmetic errors", "Totals worked out by hand on every sale invite small mistakes. On items priced from tens to hundreds of thousands of naira, one slip can cost more than a day's profit."],
  ["Debts that live in memory", "Credit sales are the easiest money to lose. A debt book makes it hard to see the total owed, how old each balance is, or what has been part-paid."],
  ["Profit is a guess", "Sales are easy to see on paper. Profit needs the cost of every item compared with its selling price, so the owner knows how much came in but not how much he actually made."],
  ["No accountability", "Anyone can write in a book, in any handwriting, and entries can be changed. Cost prices are visible to whoever holds the book, and it is hard to tell who made which sale."],
  ["Slow, unreliable reports", "A monthly summary means hours of adding up. Best sellers and slow movers stay hidden, so restocking is done by habit instead of evidence."],
  ["One fragile book", "A single physical book can be damaged by water, lost, misplaced or altered. If it goes missing, so does the memory of the business."],
  ["Constant background worry", "The hardest cost is not on any page: the owner cannot step away without wondering what is being written, what is being missed and what is being forgotten."],
];

export const compare = [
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

export const features = [
  ["Live dashboard", "Sales, receivables, low-stock items, stock value and estimated profit or loss for the day on one screen."],
  ["Products with photos", "A visual catalogue with price, cost (admin only), category and stock for every product, searchable by name, brand or SKU."],
  ["Fast sales entry", "Pick a product, set the price, record the amount paid. The system works out the balance due and updates stock instantly."],
  ["Categories per product line", "Each category collects the right details for that type of product, and new lines such as wallpaper can be added."],
  ["Supplier purchases", "Stock arriving from suppliers is recorded and added to inventory automatically, with a full history."],
  ["Customers and debtors", "See who owes what, how much has been paid, and mark balances paid as customers settle them."],
  ["Returns and receipts", "Returns are recorded with reasons and reflected in net revenue and profit, and sales keep a receipt trail."],
  ["Cartons and pieces", "Buy by the carton and sell by the carton or the piece. Stock, cost and profit are worked out for you."],
  ["IMEI, barcodes and expiry", "Record the IMEI of each phone sold, scan barcodes, and get a warning before goods expire."],
  ["WhatsApp receipts", "Send the customer a receipt after a sale, or a reminder when they owe."],
  ["Reports and exports", "Any date range, daily or monthly trends, revenue by category, profit by product and receivables aging, exportable to CSV."],
  ["Owner and staff roles", "The owner controls accounts. Staff can sell and look up stock without seeing cost prices."],
];

const screens = [
  ["01-login.webp", "Zorbit Ledger login screen", "Secure sign-in", "Every person signs in with their own account. Accounts are created by the owner from Manage Users, so only people he approves can open the system, and every action is tied to a name."],
  ["02-dashboard.webp", "Zorbit Ledger dashboard with sales, receivables, stock alerts and profit", "Dashboard: the whole shop in one glance", "Today's sales, outstanding receivables, low-stock items, the value of the stock on the shelf and estimated profit or loss for the day, with recent sales, best sellers this week and sales by staff member underneath."],
  ["03-new-sale.webp", "Zorbit Ledger new sale screen with product search and cart", "Recording a sale", "Search the catalogue, build the cart, choose the customer and payment method and enter the amount paid. The total and the balance due are worked out automatically, and stock drops the moment the sale is completed."],
  ["04-products.webp", "Zorbit Ledger product catalogue with photos, prices and stock levels", "Product catalogue with photos", "Each door has its photo, selling price, cost price (visible to the admin only), category and quantity in stock. Search by name, brand or SKU, or filter to show only items running low."],
  ["05-categories.webp", "Zorbit Ledger category management screen", "Categories that match the trade", "Fire, glass, interior, kitchen, security, sliding and steel doors, each collecting the details that matter for that type. New categories can be added for other product lines, so wallpaper can be tracked beside the doors."],
  ["06-purchases.webp", "Zorbit Ledger purchases screen with supplier purchase history", "Purchases from suppliers", "When stock arrives, the purchase is recorded against the supplier and the quantities are added to inventory in the same step. A full purchase history and a supplier list are kept."],
  ["07-customers.webp", "Zorbit Ledger customers screen listing debtors and unpaid balances", "Customers and debtors", "The handwritten debt book became a live list: who owes what, how much has been paid, who made the sale and when, with one click to mark a balance fully paid."],
  ["08-reports.webp", "Zorbit Ledger reports with revenue by category, best sellers, profit by product and receivables aging", "Reports that answer real questions", "Revenue by category, best sellers, profit by product and receivables aging for any date range, plus returns and the reasons for them. Sales, returns and aging can be exported to CSV for Excel."],
  ["09-users.webp", "Zorbit Ledger manage users screen", "Owner and staff access", "The admin adds staff accounts, promotes or deactivates users and controls who can administer the store."],
];
const tabs = ["Login", "Dashboard", "New sale", "Products", "Categories", "Purchases", "Customers", "Reports", "Staff access"];
/** The version made for SUMC Security Doors. */
export const shots: Shot[] = screens.map(([file, alt, title, text], i) => ({ tab: tabs[i], src: `/images/zorbit-ledger/${file}`, alt, title, text }));

export const day = [
  ["Open the shop, open the dashboard", "Before the first customer arrives, the owner sees yesterday's activity, what is outstanding and which items are running low. No books are opened."],
  ["Make a sale", "Staff search the product, add it to the cart, choose the customer and payment method and enter the amount paid. The total and any balance are calculated and stock reduces automatically."],
  ["Sell on credit without losing track", "If the customer pays part now, the rest is recorded as an unpaid balance against their name, ready to be collected and marked paid later."],
  ["Receive new stock", "When a delivery arrives, it is recorded as a purchase from the supplier and the quantities go straight into inventory."],
  ["Close the day with certainty", "The dashboard shows the day's sales, estimated profit and sales by staff member. The owner knows how the day went in seconds, not after an evening of adding up."],
  ["Plan the week with real numbers", "Reports show best sellers, profit by product and ageing debts, so reordering and collections are based on evidence."],
];

export const peace = [
  ["I know what is in my shop", "Stock is a number on the screen that moves with every sale and delivery, not a figure someone remembers or a count that takes a day."],
  ["I know who owes me", "Every unpaid balance has a name, an amount and a date. Money owed stops being a worry at the back of the mind."],
  ["I know what I really made", "Estimated profit and loss are shown for the day, and profit by product shows which items actually earn their place on the shelf."],
  ["I know what my staff are doing", "Each sale is linked to the person who made it. Staff sign in with their own accounts and do not see cost prices."],
  ["No internet, no problem", "The system runs on the shop's own computer. No network, no data bundle, no waiting for a website to load and no sale lost to a bad connection."],
  ["My records belong to me", "There is no cloud subscription and no outside company holding the shop's numbers. The data stays in the shop."],
];

export const decisions = [
  ["Offline first", "Unreliable internet is part of everyday life, so the app never depends on it. Everything is stored in a local database on the shop's computer."],
  ["Roles for owner and staff", "The first account created becomes the admin, who adds staff accounts. Cost prices are hidden from staff, and the checks are enforced in the application's back end, not just hidden on screen."],
  ["Secure sign-in", "Passwords are stored only as hashes and never as readable text. The owner can deactivate an account instantly."],
  ["Stock that updates itself", "Sales reduce stock and purchases increase it automatically, so the numbers on screen match the shelf without anyone counting."],
  ["Flexible categories", "Doors, wallpaper and any future product line need different details. Categories define what is collected for each, so data stays consistent without forcing every product into one form."],
  ["Simple enough to learn in a day", "A clear sidebar, large buttons and plain language follow the shop's routine, so staff do not need training in software."],
];

export const faqs = [
  ["Does Zorbit Ledger need internet?", "The online version does, and works on any phone or computer. The offline version runs on one Windows computer and needs no connection."],
  ["Can I try it first?", "Yes. The demo opens a sample phone, grocery or building shop with owner and staff logins. Nothing you do there is saved."],
  ["Who is it for?", "Shops and small businesses that sell physical products and often sell on credit, and that currently rely on notebooks, memory or scattered spreadsheets."],
  ["Can I sell on credit and track debts?", "Yes. Part-payments are recorded against the customer, and the Customers screen lists every unpaid balance until it is marked paid."],
  ["Can staff see my cost prices?", "No. Staff accounts can sell and look up stock, but cost prices and profit figures are visible to admins only."],
  ["Can I track more than one product line?", "Yes. You create categories for each line and choose which details each one collects. SUMC uses door categories, and a line such as wallpaper can be added the same way."],
  ["Can I get my data into Excel?", "Yes. Sales, returns and receivables aging can be exported to CSV, which Excel opens directly."],
  ["How is it delivered?", "Online, you log in on a website. Offline, you get an installer for the shop's Windows computer. Message us and we will help you choose."],
];
