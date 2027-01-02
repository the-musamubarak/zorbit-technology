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
    approach: "Customers search or browse by category, sort by newest, most popular or biggest discount, save items to a wishlist and check out from a cart. Prices and discounts are shown on every product, out-of-stock items are marked, and payment is by simple bank transfer. The layout was made for phones as well as desktops.",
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
    intro: "We built Litremark for companies that move petroleum products by road. It follows each tanker from the depot to the customer and shows how much fuel went missing on the way.",
    problem: "A tanker leaves the depot with 33,000 litres and arrives with a little less. Is that normal, or did someone steal it? When trips, deliveries and vehicle papers are kept in separate books, it is hard to say. It is also easy to miss a truck that should not be on the road.",
    approach: "Each load is measured at the depot and again at the customer. If more is missing than that product normally loses, the delivery waits for a review, and suspected theft has to be investigated first. If you request a trip, someone else has to approve it. A truck with expired papers or an open safety fault cannot leave. A 3D satellite map shows where each truck should be by now, and new theft reports show up on it once someone saves them.",
    resultTitle: "Where it stands",
    result: "The demo is online and you can try it now, without a password. Go in as the administrator, the operations manager or the dispatch officer, and change whatever you like in your own private copy. Truck positions come from the trip schedule for now. For a real fleet, we can connect GPS trackers.",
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
    title: "One website for every service and workshop.",
    intro: "Writers Support Services helps researchers with editing, statistical analysis and graphic design. Before this website, you had to send a direct message to find out what was on offer.",
    problem: "Enquiries came in through direct messages, word of mouth and one-off conversations. There was nowhere to see which services were available, what a workshop covered or how to sign up.",
    approach: "Visitors can read about each service, browse the resource store and register for a workshop without having to ask first. Those are the three things people come for, so each one has its own way in.",
    result: "Every enquiry, social post and referral can now point to the same website. Visitors can go from browsing to booking without waiting for a reply.",
    tools: ["Website build", "Resource store", "Workshop registration flow"],
    liveUrl: "https://writerssupportservices.com/",
    liveLabel: "Visit the live website",
  },
  {
    slug: "universal-skill-academy",
    name: "Universal Skills Academy",
    kind: "Skills development website",
    cover: "/images/website-universal-skill-academy.webp",
    title: "A website for learners, institutions and partners.",
    intro: "Universal Skills Academy is a national skills-development initiative. Learners, institutions and partners all use its website, and each group comes with different questions.",
    problem: "Details about the programmes and partnerships were spread across different materials. A young person looking for a programme, an institution thinking about a partnership and someone looking into the campaign had no single place to check.",
    approach: "Learners can compare six programmes on a ruler marked in weeks. The campaign has its own place on the home page, and partners can contact the academy directly. The colours and the gear come from the academy's own logo. The contact form opens WhatsApp or email with the message ready to send.",
    result: "The academy now has one website for its mission, its programmes and its campaign. Each group can find the part meant for them and see what to do next.",
    tools: ["Website build", "Programme discovery", "Campaign section"],
    images: [
      { src: "/images/website-universal-skill-academy.webp", alt: "Universal Skills Academy home page, with trainees at work in front of a large yellow gear" },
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
    title: "Stock, sales and debts in one app.",
    intro: "A growing phone and communications shop kept track of its stock, sales and customer debts in notebooks, from memory, or by asking whoever was on shift.",
    problem: "To find out what was in stock or who owed money, someone had to go back through the notebooks and piece it together. It was just as hard to say who had access to what.",
    approach: "We built a desktop app that does not need a steady internet connection, because the shop cannot stop selling when the network is bad. Each person's role decides what they can open. Products are sorted into categories, debts are recorded against each customer, and the app keeps a history of every stock movement.",
    result: "The business can check its stock, sales and unpaid debts in one place, and see who did what and when.",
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
    title: "Airtime, data and bills from one wallet.",
    intro: "TopUp Hub is a Nigerian app for buying airtime and data and paying bills. This kind of app is often called a VTU, or virtual top-up, platform.",
    problem: "When someone buys airtime or pays a bill, they expect it to go through and their wallet balance to update straight away. For that, wallet funding, the top-up provider and the payment confirmation all have to work together. If one of them fails, the app has to notice.",
    approach: "We connected TopUp Hub to two providers, so a purchase has a second route if the first one fails. Paystack handles wallet funding. The customer funds the wallet, buys what they need and sees the result.",
    result: "Customers can fund a wallet and use it for airtime, data and bills. We have confirmed that wallet funding works from start to finish, and a fault at one provider does not have to stop a purchase.",
    tools: ["React", "Supabase", "Paystack"],
    images: [
      { src: "/images/topup-hub-1.webp", alt: "TopUp Hub welcome screen for buying airtime and data" },
      { src: "/images/topup-hub-2.webp", alt: "TopUp Hub welcome screen for paying electricity and cable TV" },
      { src: "/images/topup-hub-3.webp", alt: "TopUp Hub log-in screen" },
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
