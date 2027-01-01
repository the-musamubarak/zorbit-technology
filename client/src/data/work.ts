/** Project copy used by the home page, the work page and the case studies. */
export type Project = {
  slug: string;
  name: string;
  kind: string;
  cover: string;
  title: string;
  intro: string;
  problem: string;
  approach: string;
  result: string;
  /** Heading above the result, when nothing has changed for a client yet. */ resultTitle?: string;
  tools: string[];
  images?: { src: string; alt: string }[];
  liveUrl?: string;
  liveLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "iconium",
    name: "ICONIUM",
    kind: "Online gadget store",
    cover: "/images/iconium-home.webp",
    title: "A gadget store that is open to all 36 states.",
    intro: "ICONIUM is the online store of DeGreat Communication Company, selling smartphones, earbuds, chargers and accessories across Nigeria.",
    problem: "A gadget shop sells hundreds of small items that differ by phone model, and buyers want to know the price, the stock and the delivery terms before they commit. That is hard to manage one chat message at a time.",
    approach: "The store is organised the way people shop for gadgets. Customers search or browse by category, sort by newest, most popular or biggest discount, save items to a wishlist and check out from a cart. Prices and discounts are shown on every product, out-of-stock items are marked, and payment is by simple bank transfer. The layout was made for phones as well as desktops.",
    result: "ICONIUM now has a storefront customers can browse at any hour, with order tracking, delivery and returns information, and a WhatsApp button for questions.",
    tools: ["Product catalogue", "Cart and wishlist", "Order tracking", "WhatsApp contact"],
    images: [
      { src: "/images/iconium-home.webp", alt: "ICONIUM home page on desktop with search, featured offers and categories" },
      { src: "/images/iconium-mobile.webp", alt: "ICONIUM home page on a phone" },
    ],
    liveUrl: "https://iconium-store-mu.vercel.app",
    liveLabel: "Visit the ICONIUM store",
  },
  {
    slug: "litremark",
    name: "Litremark",
    kind: "Operations software for petroleum haulage",
    cover: "/images/litremark/cover.webp",
    title: "Know where every litre went.",
    intro: "Litremark is our operations app for companies that move petroleum products by road. It follows each tanker load from the depot to the customer and shows what went missing on the way.",
    problem: "A tanker leaves the depot with 33,000 litres and arrives with a little less. Some loss is normal and some is theft. When trips, deliveries, vehicle papers and driver licences are kept in separate books, nobody can tell which is which, or which vehicle should not be on the road.",
    approach: "Each load is measured twice, and anything beyond the normal loss for that product waits for review. Suspected theft must be investigated before anyone can approve the delivery. The person who requests a trip cannot approve it, and expired papers or an open safety fault stop a vehicle from leaving. A 3D satellite map shows where each trip should be by now, and new theft reports and incidents appear on it as soon as they are saved.",
    resultTitle: "Where it stands",
    result: "Litremark is a working demo built by Zorbit, and every record in it is made up. Open it as an administrator, an operations manager or a dispatch officer, with no password. You get a private copy to change as you like. Vehicle positions come from the trip schedule, and GPS trackers can be added for a real fleet.",
    tools: ["Live 3D map", "Trip approvals", "Loss and theft tracking", "Vehicle and driver records", "Audit log"],
    images: [
      { src: "/images/litremark/landing.webp", alt: "Litremark opening page, with tankers moving along a map of Nigerian highways" },
      { src: "/images/litremark/dashboard.webp", alt: "Dashboard with 150 vehicles by status and the problems that need attention" },
      { src: "/images/litremark/map.webp", alt: "3D satellite map of Nigeria with depots, vehicles on highways and theft by state" },
      { src: "/images/litremark/losses.webp", alt: "Losses page with the value of shortages, their trend and their causes" },
    ],
    liveUrl: "https://haulage-operations.vercel.app",
    liveLabel: "Try the live demo",
  },
  {
    slug: "writers-support-services",
    name: "Writers Support Services",
    kind: "Academic services website",
    cover: "/images/website-writers-support-services.webp",
    title: "From scattered enquiries to a clear front door.",
    intro: "Writers Support Services helps researchers move through academic services, but before this build that help started with a DM, not a destination.",
    problem: "Enquiries about Writers Support Services' offerings arrived scattered through direct messages, word of mouth, and one-off conversations. There was no single place a prospective client could go to see what services existed, what a workshop involved, or how to actually start.",
    approach: "We built a website structured around how a researcher actually moves through the service: discover what's offered, browse resources, and register for a workshop, without needing to ask first. The information architecture was shaped around three entry points (service discovery, the resource store and workshop registration), so each visitor lands on the path that matches what they came for.",
    result: "Writers Support Services now has one canonical destination they can point every enquiry, social post, and referral to. Visitors can move from browsing to booking on their own, instead of the process depending on a reply.",
    tools: ["Website build", "Resource store", "Workshop registration flow"],
    liveUrl: "https://writerssupportservices.com/",
    liveLabel: "Visit the live website",
  },
  {
    slug: "universal-skill-academy",
    name: "Universal Skill Academy",
    kind: "Skills development website",
    cover: "/images/website-universal-skill-academy.webp",
    title: "Giving a national mission a single home.",
    intro: "Universal Skill Academy's mission spans learners, institutions, and partners: three audiences that each needed a different reason to act.",
    problem: "As a national skills-development initiative, Universal Skill Academy's mission, programme structure, and partnership pathways lived across scattered materials. A young person looking for a programme, an institution weighing a partnership, and a collaborator evaluating the campaign each needed different information, and none of it lived in one place.",
    approach: "We built a website organised around those three audiences rather than a single generic message: learners compare six programmes on a ruler marked in weeks, the campaign has its own place on the home page, and partners get a direct way to make contact. The colours and the gear come from the academy's own logo, and the contact form opens WhatsApp or email with the message ready to send.",
    result: "Universal Skill Academy now has one hub that carries its mission and programme structure consistently, with each audience able to find their own next step instead of one message trying to serve everyone at once.",
    tools: ["Website build", "Programme discovery", "Campaign CTA"],
    images: [
      { src: "/images/website-universal-skill-academy.webp", alt: "Universal Skill Academy home page, with trainees at work in front of a large yellow gear" },
      { src: "/images/universal-skill-academy-programmes.webp", alt: "Six programmes drawn as bars on a ruler, from 8 weeks to 20 weeks and one that runs all year" },
    ],
    liveUrl: "https://universalskillacademy.com/",
    liveLabel: "Visit the live website",
  },
  {
    slug: "inventory-software",
    name: "Inventory software",
    kind: "Stock and debt tracking for a phone shop",
    cover: "/images/inventory-app-dashboard.webp",
    title: "Turning memory and notebooks into one operating view.",
    intro: "A growing retail and communications business was tracking stock, sales, and customer debt the way most small businesses start out: across notebooks, memory, and whoever was on shift.",
    problem: "Stock position, daily sales, and outstanding customer debt were spread across notebooks, informal records, and staff memory. Reconciling what was actually owed, what was in stock, or who had access to what took reconstruction after the fact rather than a quick look.",
    approach: "We built a dedicated desktop system designed to work reliably without depending on a steady internet connection, a real constraint for a business that can't afford downtime over a network issue. It covers role-based staff access, category management, debt tracking against customers, and an audit trail of stock movement, so the business has one operating view instead of several partial ones.",
    result: "The business can now check stock position, sales movement, and outstanding debt in one place, with a record of who did what and when, replacing after-the-fact reconstruction with a live view.",
    tools: ["Inventory control", "Debt tracking", "Business reporting"],
    images: [
      { src: "/images/inventory-app-dashboard.webp", alt: "Inventory software dashboard showing sales, receivables, stock value and product signals" },
      { src: "/images/inventory-app-reports.webp", alt: "Inventory software reporting view showing revenue, profit, sales, and returns" },
      { src: "/images/inventory-app-users.webp", alt: "Inventory software user management view" },
    ],
  },
  {
    slug: "topup-hub",
    name: "TopUp Hub",
    kind: "Airtime, data and bill payment app",
    cover: "/images/topup-hub-1.webp",
    title: "Building the plumbing behind everyday top-ups.",
    intro: "TopUp Hub is a Nigerian VTU (virtual top-up) platform, the kind of everyday app people trust to move real money in real time.",
    problem: "A VTU platform lives or dies on reliability: a customer buying airtime, data, or paying a bill expects the transaction to go through cleanly and the wallet balance to reflect it immediately. That reliability depends on wallet funding, provider routing, and payment confirmation all working together without silent failure points.",
    approach: "We built TopUp Hub with a dual-provider architecture so a transaction has a fallback path instead of a single point of failure, with Paystack handling wallet funding end-to-end. The focus throughout was on keeping the customer-facing flow simple and predictable (fund wallet, transact, see the result) while the routing and provider logic underneath does the harder work of staying reliable.",
    result: "TopUp Hub gives customers a dependable, straightforward way to handle everyday digital top-ups and payments, with wallet funding confirmed working end-to-end and a provider setup built to keep transactions moving rather than stalling on a single point of failure.",
    tools: ["React", "Supabase", "Paystack"],
    images: [
      { src: "/images/topup-hub-1.webp", alt: "TopUp Hub VTU application screenshot 1" },
      { src: "/images/topup-hub-2.webp", alt: "TopUp Hub VTU application screenshot 2" },
      { src: "/images/topup-hub-3.webp", alt: "TopUp Hub VTU application screenshot 3" },
    ],
  },
  {
    slug: "my-deen-companion",
    name: "My Deen Companion",
    kind: "Quran and prayer app for Android",
    cover: "/images/deen/card.webp",
    title: "The Quran, prayer times and daily duas in one app.",
    intro: "My Deen Companion is a free Android app designed and built by Zorbit's founder, Musa Mubarak Abdulaziz. It has no ads and needs no account.",
    problem: "Reading the Quran, checking prayer times, finding the Qibla and keeping up with daily duas often means moving between several apps. Someone learning to read also needs to know which word the reciter has reached.",
    approach: "The reader highlights each word as it is recited. Prayer times follow the phone's location, with the full adhan at each prayer and a Qibla compass. Hadith are arranged by topic, the azkar have a counter, and any verse can be shared as an image. The texts are stored in the app, so they open without internet.",
    result: "The app is on Google Play for Android 7.0 and later. Names, bookmarks and reading history stay on the user's own phone.",
    tools: ["React and TypeScript", "Capacitor for Android", "Offline texts", "Adhan and reminders"],
    images: [
      { src: "/images/deen/today.webp", alt: "Today screen with a countdown to Maghrib and the last verse read" },
      { src: "/images/deen/highlight.webp", alt: "Quran reader with the word being recited highlighted" },
      { src: "/images/deen/prayer.webp", alt: "Prayer times for Abuja" },
      { src: "/images/deen/hadith.webp", alt: "A hadith on intentions in Arabic and English, with its source" },
      { src: "/images/deen/azkar.webp", alt: "Morning azkar with seven of 22 completed" },
      { src: "/images/deen/share.webp", alt: "Sharing a verse as an image, with three colour styles" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.deencompanion.app",
    liveLabel: "Get it on Google Play",
  },
];

export const dashboards = [
  { title: "Insurance Dashboard", text: "Motor insurance risk and claims, by car, age group and coverage.", image: "/images/dashboard-insurance.webp", href: "https://app.powerbi.com/view?r=eyJrIjoiYzQ0YjdkZTgtMjExNi00MjU0LTk0YzYtMmM2MDhmYmU1ZGM0IiwidCI6ImJiODFhNDdjLTJiMzMtNGVkOC05NGZlLTgwM2YwYmJiZjE0OSJ9&embedImagePlaceholder=true&pageName=732b15e505165348cb75" },
  { title: "NITDA Dashboard", text: "File tracking and contract values. An independent innovation-challenge entry by Zorbit's founder.", image: "/images/dashboard-nitda.webp", href: "https://app.powerbi.com/view?r=eyJrIjoiYzQ3MTAyODMtY2NjNC00YjBmLWFiNDAtZjhmMmQzODYxNTFlIiwidCI6ImJiODFhNDdjLTJiMzMtNGVkOC05NGZlLTgwM2YwYmJiZjE0OSJ9" },
  { title: "UK Accident Dashboard", text: "Road casualties by date, severity and conditions, from a public Kaggle dataset.", image: "/images/dashboard-uk-accident.webp", href: "https://app.powerbi.com/view?r=eyJrIjoiMDU3MDAxOGItYjg1MS00NDQ5LTkyNGYtMGRkM2U0MThhOWFhIiwidCI6ImJiODFhNDdjLTJiMzMtNGVkOC05NGZlLTgwM2YwYmJiZjE0OSJ9" },
  { title: "Supermarket Dashboard", text: "Revenue, profit and order status across product categories.", image: "/images/dashboard-supermarket.webp", href: "https://app.powerbi.com/view?r=eyJrIjoiMmI2OTgxZDAtNmVkMi00YTNmLTk3MWMtNjgwZTRlYjM3MWI2IiwidCI6ImJiODFhNDdjLTJiMzMtNGVkOC05NGZlLTgwM2YwYmJiZjE0OSJ9" },
  { title: "Fitness Dashboard", text: "Gym sessions, membership and revenue by month.", image: "/images/dashboard-fitness.webp", href: "https://app.powerbi.com/view?r=eyJrIjoiZDc2ZTg3ZmYtYTMyYi00ODkxLTgxMzgtNGIyODAwOGVmOWJlIiwidCI6ImJiODFhNDcjLTJiMzMtNGVkOC05NGZlLTgwM2YwYmJiZjE0OSJ9" },
];
