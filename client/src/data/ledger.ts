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
  ["Not knowing what is in stock", "To know how many of one door are left, someone has to count them or add up pages of entries. When a delivery or a sale is written down late, or not at all, the book no longer matches the shelf."],
  ["Mistakes in the adding up", "Every total is worked out by hand. These items cost tens to hundreds of thousands of naira, so one slip can cost more than a day's profit."],
  ["Forgotten debts", "Credit sales are the easiest money to lose. In a debt book it is hard to see the total owed, how old each balance is or what has been part-paid."],
  ["Guessing the profit", "The book shows what came in. To know the profit, the owner has to compare the cost of every item with its selling price, and that rarely gets done."],
  ["No way to tell who did what", "Anyone can write in the book, and entries can be changed. Whoever holds it can see the cost prices, and it is hard to tell who made which sale."],
  ["Slow reports", "A monthly summary takes hours of adding up. Without one, nobody can say what sells best, so restocking is done by habit."],
  ["Only one copy", "A book can get wet, go missing or be altered. If it is lost, the shop's records go with it."],
  ["Worry when the owner is away", "The owner cannot leave the shop without wondering what is being written down and what is being missed."],
];

export const compare = [
  ["Knowing what is in stock", "Count by hand or flip through pages and trust the last tally", "The quantity left of every product, with an alert when it is time to reorder"],
  ["Working out a sale", "Totals added up by hand on every sale", "The app works out totals and balances, and you can change the price on any sale"],
  ["Money owed by customers", "Debts in a notebook and in the owner's memory", "A debtor list showing amount paid, amount outstanding and who made the sale"],
  ["Knowing the profit", "Needs cost and selling price compared by hand, so it is rarely known", "Estimated profit or loss on the dashboard, and profit by product in reports"],
  ["Staff accountability", "Entries in anyone's handwriting, hard to check, and cost prices visible to whoever holds the book", "Each sale shows who made it, and staff cannot see cost prices"],
  ["Finding a record", "Turning pages and hoping the entry was written", "Search products by name, brand or SKU and customers by name, phone or email"],
  ["Reports", "Hours of adding up at month end, if done at all", "Reports for any dates, by day or month, with files for Excel"],
  ["Returns and corrections", "Crossed-out lines and notes in the margin", "Returns recorded with reasons, and net revenue and profit shown after returns"],
  ["Risk to the records", "One physical book that can be damaged, lost or altered", "Typed records you can search, kept in the app"],
  ["Deciding what to reorder", "Guesswork and habit", "Best sellers and the low-stock list show what to buy next"],
];

export const features = [
  ["Dashboard", "The day's sales, money owed, low stock, stock value and estimated profit or loss on one screen."],
  ["Products with photos", "Each product has a photo, price, category and stock level, and a cost price only the admin can see. Search by name, brand or SKU."],
  ["Fast sales entry", "Pick a product, set the price, record the amount paid. The app works out the balance and updates the stock."],
  ["Categories per product line", "Each category records the details that type of product needs, and you can add new ones, such as wallpaper."],
  ["Supplier purchases", "Record what arrives from a supplier and it is added to your stock, with a history of every purchase."],
  ["Customers and debtors", "See who owes what, how much has been paid, and mark balances paid as customers settle them."],
  ["Returns and receipts", "Record a return with its reason, and revenue and profit are corrected. Every sale keeps its receipt."],
  ["Cartons and pieces", "Buy by the carton and sell by the carton or the piece. Stock, cost and profit are worked out for you."],
  ["IMEI, barcodes and expiry", "Record the IMEI of each phone sold, scan barcodes, and get a warning before goods expire."],
  ["WhatsApp receipts", "Send the customer a receipt after a sale, or a reminder when they owe."],
  ["Reports and exports", "See revenue by category, profit by product and how old each debt is, for any dates. Download the files for Excel."],
  ["Owner and staff roles", "The owner controls accounts. Staff can sell and look up stock without seeing cost prices."],
];

const screens = [
  ["01-login.webp", "Zorbit Ledger login screen", "Secure sign-in", "Everyone signs in with their own account. The owner creates the accounts, so only people he approves can open the app, and every action has a name on it."],
  ["02-dashboard.webp", "Zorbit Ledger dashboard with sales, receivables, stock alerts and profit", "The dashboard", "Today's sales, money still owed, low stock, the value of the stock and the day's estimated profit or loss. Recent sales, the week's best sellers and sales by each member of staff are underneath."],
  ["03-new-sale.webp", "Zorbit Ledger new sale screen with product search and cart", "Recording a sale", "Search the catalogue, build the cart, choose the customer and payment method and enter the amount paid. The app works out the total and the balance, and the stock goes down when the sale is completed."],
  ["04-products.webp", "Zorbit Ledger product catalogue with photos, prices and stock levels", "Product catalogue with photos", "Each door has its photo, selling price, cost price (visible to the admin only), category and quantity in stock. Search by name, brand or SKU, or filter to show only items running low."],
  ["05-categories.webp", "Zorbit Ledger category management screen", "Categories for doors", "Fire, glass, interior, kitchen, security, sliding and steel doors, each with the details that type needs. The shop can add more categories, so wallpaper can be tracked beside the doors."],
  ["06-purchases.webp", "Zorbit Ledger purchases screen with supplier purchase history", "Purchases from suppliers", "When stock arrives, it is recorded against the supplier and added to the stock in the same step. The app keeps a list of suppliers and every past purchase."],
  ["07-customers.webp", "Zorbit Ledger customers screen listing debtors and unpaid balances", "Customers and debtors", "This replaced the handwritten debt book. It lists who owes what, how much they have paid, who made the sale and when. One click marks a balance as paid."],
  ["08-reports.webp", "Zorbit Ledger reports with revenue by category, best sellers, profit by product and receivables aging", "Reports", "Revenue by category, best sellers, profit by product, the age of each debt, and returns with their reasons, for any dates. Sales, returns and debts can be downloaded for Excel."],
  ["09-users.webp", "Zorbit Ledger manage users screen", "Owner and staff access", "The admin adds staff accounts, promotes or deactivates users and controls who can administer the store."],
];
const tabs = ["Login", "Dashboard", "New sale", "Products", "Categories", "Purchases", "Customers", "Reports", "Staff access"];
/** The version made for SUMC Security Doors. */
export const shots: Shot[] = screens.map(([file, alt, title, text], i) => ({ tab: tabs[i], src: `/images/zorbit-ledger/${file}`, alt, title, text }));

export const day = [
  ["Open the shop", "Before the first customer arrives, the owner can see yesterday's sales, who still owes money and which items are running low."],
  ["Make a sale", "Staff search for the product, add it to the cart, choose the customer and payment method and enter the amount paid. The app works out the total and any balance, and lowers the stock count."],
  ["Sell on credit", "If the customer pays part now, the rest is recorded as an unpaid balance against their name until it is collected and marked paid."],
  ["Receive new stock", "A delivery is recorded as a purchase from the supplier, and the quantities are added to the stock."],
  ["Close for the day", "The dashboard shows the day's sales, the estimated profit and what each member of staff sold. Nobody has to spend the evening adding up."],
  ["Plan the week", "Reports show the best sellers, the profit on each product and the oldest debts, so the owner knows what to reorder and who to call."],
];

export const peace = [
  ["I know what is in my shop", "The stock figure changes with every sale and delivery, so nobody has to spend a day counting."],
  ["I know who owes me", "Every unpaid balance has a name, an amount and a date."],
  ["I know what I made", "The dashboard shows the day's estimated profit or loss, and a report shows which products earn the most."],
  ["I know what my staff are doing", "Each sale is linked to the person who made it. Staff sign in with their own accounts and do not see cost prices."],
  ["It works without internet", "The app runs on the shop's own computer, so a bad network or finished data does not stop a sale."],
  ["My records stay with me", "The data is kept in the shop. There is no cloud subscription, and no other company holds the numbers."],
];

export const decisions = [
  ["It works offline", "The internet is not reliable enough to depend on, so everything is stored in a database on the shop's computer."],
  ["Roles for owner and staff", "The first account created becomes the admin, who adds the staff accounts. Cost prices are hidden from staff, and the app checks this behind the screen too."],
  ["Secure sign-in", "Passwords are stored as hashes, so nobody can read them. The owner can switch off an account at any time."],
  ["Stock updates by itself", "Sales reduce stock and purchases increase it, so nobody has to change the numbers by hand."],
  ["Categories for each kind of product", "Doors and wallpaper need different details. Each category has its own list of what to record, and new ones can be added."],
  ["Simple enough to learn in a day", "The menu, the large buttons and the plain wording follow the shop's routine, so staff do not need training in software."],
];

export const faqs = [
  ["Does Zorbit Ledger need internet?", "The online version does, and works on any phone or computer. The offline version runs on one Windows computer and needs no connection."],
  ["Can I try it first?", "Yes. The demo opens a sample phone, grocery or building shop with owner and staff logins. Nothing you do there is saved."],
  ["Who is it for?", "Shops and small businesses that sell physical products and often sell on credit, and keep their records in notebooks, spreadsheets or their heads."],
  ["Can I sell on credit and track debts?", "Yes. Part-payments are recorded against the customer, and the Customers screen lists every unpaid balance until it is marked paid."],
  ["Can staff see my cost prices?", "No. Staff accounts can sell and look up stock, but cost prices and profit figures are visible to admins only."],
  ["Can I track more than one product line?", "Yes. You create categories for each line and choose which details each one collects. SUMC uses door categories, and a line such as wallpaper can be added the same way."],
  ["Can I get my data into Excel?", "Yes. You can download sales, returns and the age of each debt as CSV files, which open in Excel."],
  ["How is it delivered?", "Online, you log in on a website. Offline, you get an installer for the shop's Windows computer. Message us and we will help you choose."],
];
