export type Project = {
  slug: string;
  title: string;
  tagline: string;
  purpose: string;
  features: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: "active" | "archived";
  featured?: boolean;
  badge?: string;
  cover?: string;
  screenshots: {
    src: string;
    alt: string;
    caption?: string;
    ratio?: "default" | "compact" | "wide" | "portrait";
    width?: number;
    height?: number;
  }[];
  /** Screenshots of the app UI. Phone-shaped, so they get their own grid. */
  uiShots?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  videoUrl?: string;
  learned?: string[];
  /** e.g. "Won 3rd place at Polytechnic Institute of Tabaco Startup Competition" */
  award?: string;
  teamSize?: string;
  timeline?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "stockrelay",
    title: "StockRelay",
    featured: true,
    badge: "FEATURED · LIVE SAAS",
    tagline:
      "Shopify-to-Discord crowd-fulfillment platform for Roblox digital item stores.",
    cover: "/projects/stockrelay-cover.jpg",
    purpose:
      "Independent Roblox digital item stores usually fulfill orders by manually messaging staff in Discord or relying on fragile trade bots. StockRelay connects a store's checkout directly to its private Discord supplier pool: buyers verify their order code and Roblox username right on the storefront (no Discord account required), verified suppliers claim payout offers with double-claim protection, a private delivery ticket bridges 2-way live web-to-Discord chat, stalled claims auto-reassign, and completed deliveries credit supplier wallets automatically.",
    features: [
      "Instant Shopify & custom storefront order sync",
      "On-site buyer claim portal (no Discord account needed)",
      "Atomic Discord supplier claim lock with 2-digit check",
      "2-way live delivery chat bridging storefront & Discord",
      "Automatic anti-ghost reassignment & strike tracking",
      "Supplier payout wallet, ledger & SEO/AEO landing hub",
    ],
    tech: [
      "Node.js",
      "Python",
      "discord.py",
      "JavaScript",
      "HTML / CSS",
      "Vercel",
      "SEO / AEO",
    ],
    liveUrl: "https://www.stockrelay.cc",
    videoUrl: "https://youtu.be/42r3MyMk2Ag",
    status: "active",
    teamSize: "Solo founder & developer",
    screenshots: [
      {
        src: "/projects/stockrelay-01.jpg",
        alt: "StockRelay landing hero with Shopify-to-Discord dispatch diagram and interactive flow tabs",
        caption: "Landing hero & dispatch diagram",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/stockrelay-02.jpg",
        alt: "StockRelay four-step automated fulfillment walkthrough",
        caption: "Four-step fulfillment workflow",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/stockrelay-03.jpg",
        alt: "StockRelay interactive pricing deck with pay-per-100 orders and one-time unlimited options",
        caption: "Pay-as-you-deliver & unlimited pricing",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/stockrelay-04.jpg",
        alt: "StockRelay dark-mode buyer claim portal for verifying Shopify confirmation code and Roblox username",
        caption: "Dark-mode buyer claim portal",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
    ],
    learned: [
      "Architecting an end-to-end B2B SaaS spanning an embedded storefront widget, dispatch server, and 24/7 Discord bot",
      "Preventing double deliveries and stalled tickets with atomic supplier locks and automated timeout reassignment",
      "Pairing a conversion-focused SEO/AEO marketing site with a calm, distraction-free dark buyer portal",
      "Shipping interactive live-flow demos and real operator pricing experiments from scratch",
    ],
  },
  {
    slug: "shiftdesk",
    title: "ShiftDesk",
    badge: "UNIFIED SUPPORT SAAS",
    tagline:
      "Unified multi-platform support desk stitching Discord, Gmail, Shopify, and eBay into one fast inbox.",
    cover: "/projects/shiftdesk-cover.jpg",
    purpose:
      "High-volume online stores lose minutes on every ticket jumping between Discord servers, Gmail threads, Shopify Chat, and eBay messages. ShiftDesk unifies all four platforms into one chronological thread stitched automatically by order number, pairing an Apple Messages-inspired 3-pane operator cockpit with fact-grounded AI reply drafts, live slash macros (/restock, /status, /proof), one-click #ops-handoff shift summaries, HMAC-verified webhooks, Supabase RLS tenant isolation, and paid per-pack or lifetime licensing.",
    features: [
      "Cross-channel identity stitching across Discord, Gmail, Shopify & eBay",
      "Apple Messages-inspired 3-pane inbox with live order context",
      "Fact-grounded AI reply drafts & live-variable /macros",
      "One-click #ops-handoff shift summaries across timezones",
      "2-way discord.py ticket bridge & HMAC-verified Shopify webhooks",
      "Multi-tenant Supabase Postgres schema with Row Level Security",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase RLS",
      "discord.py",
      "Gemini API",
    ],
    repoUrl: "https://github.com/yobb-bit/shiftdesk",
    status: "active",
    teamSize: "Solo founder & developer",
    screenshots: [
      {
        src: "/projects/shiftdesk-01.jpg",
        alt: "ShiftDesk landing hero with Apple Messages-style 3-pane multi-platform inbox preview",
        caption: "Landing hero & Apple Messages-style 3-pane inbox",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/shiftdesk-02.jpg",
        alt: "ShiftDesk interactive How it works workflow deck showing 4-platform stitching into one thread",
        caption: "4-platform stitching & workflow deck",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/shiftdesk-03.jpg",
        alt: "ShiftDesk Platform proof stage routing one reply simultaneously to Discord, Gmail, Shopify, and eBay",
        caption: "Multi-platform reply router proof",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/shiftdesk-04.jpg",
        alt: "ShiftDesk paid SaaS pricing cards with $19.99 per 100 tickets and $68.67 one-time unlimited license",
        caption: "Paid usage & lifetime licensing",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
    ],
    learned: [
      "Designing a deterministic cross-channel stitching engine with idempotent webhook ingestion across four distinct messaging platforms",
      "Combining an Editorial Neo-Pop marketing system with a calm, authentic Apple Messages-inspired product showcase",
      "Grounding AI reply drafts strictly on verified payment and fulfillment state to eliminate hallucinated support promises",
      "Building a commercial B2B SaaS onboarding flow, license-gated workspace, and multi-tenant Supabase RLS architecture",
    ],
  },
  {
    slug: "swalts",
    title: "SWALTS",
    badge: "E-COMMERCE STOREFRONT",
    tagline:
      "Editorial Neo-Pop candy storefront with 17 character bags and a custom Mix-5 builder.",
    cover: "/projects/swalts-cover.jpg",
    purpose:
      "A fan-made confectionery storefront concept for SWALTS (Saul + Walt), selling resealable small-batch gummy bags molded into 17 iconic Breaking Bad and Better Call Saul character heads. Built from scratch on my SUNBOLT Editorial Neo-Pop design architecture using plain HTML, CSS, and vanilla JavaScript — featuring dynamic IUPAC periodic-table element typography, a center-focused pouch carousel, an interactive custom Mix-5 bag builder, and a slide-over briefcase cart.",
    features: [
      "SUNBOLT Editorial Neo-Pop system with Light & Dark themes",
      "Dynamic site-wide IUPAC periodic element tile typography",
      "Hazmat Yellow inset hero + 4-tab Obsidian Quick Bag Dock",
      "Center-focused 3-card flagship bag carousel",
      "All 17 character candy bags with Breaking Bad / BCS filters",
      "Custom Mix-5 pouch builder + briefcase drawer (15% off 3+)",
    ],
    tech: [
      "HTML5",
      "CSS3",
      "Vanilla JS",
      "SUNBOLT Design System",
      "Design Tokens",
    ],
    liveUrl: "https://yobb-bit.github.io/swalts/",
    repoUrl: "https://github.com/yobb-bit/swalts",
    status: "active",
    teamSize: "Solo build",
    screenshots: [
      {
        src: "/projects/swalts-01.jpg",
        alt: "SWALTS Hazmat Yellow hero with floating periodic element tiles and 4-tab Obsidian Quick Bag Dock",
        caption: "SUNBOLT hero & quick bag dock",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/swalts-02.jpg",
        alt: "SWALTS center-focused 3-card flagship candy bag carousel",
        caption: "Flagship 3-card bag carousel",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/swalts-03.jpg",
        alt: "SWALTS catalog of 17 single-flavor character head gummy candy bags",
        caption: "All 17 single-flavor character bags",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/swalts-04.jpg",
        alt: "SWALTS interactive custom Mix-5 pouch builder with live slot summary",
        caption: "Custom Mix-5 pouch builder",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
    ],
    learned: [
      "Creating a reusable Editorial Neo-Pop design architecture (SUNBOLT) with semantic light/dark CSS tokens and zero framework overhead",
      "Writing a runtime IUPAC periodic-table matcher in vanilla JavaScript to stylize headings and product names automatically",
      "Building synchronized e-commerce interactions (focus carousel, custom bundle builder, slide-over cart drawer) without external UI libraries",
    ],
  },
  {
    slug: "pila",
    title: "PILA",
    badge: "3RD PLACE STARTUP",
    tagline: "Virtual queuing system for Filipino government offices.",
    cover: "/projects/pila-cover.jpg",
    purpose:
      "Instead of arriving extremely early and waiting in long lines, people can access PILA, create an account, and get a virtual ticket from their device. When it's their turn (or when they're about to be called), they're notified to go to the office. Failing to show up when called may result in being skipped.",
    features: [
      "Remote queue ticketing",
      "Account creation and authentication",
      "QR code verification",
      "Staff dashboard for managing queues",
      "Turn notifications to reduce crowding",
      "Installable as a PWA",
    ],
    tech: [
      "@supabase/supabase-js",
      "@supabase/ssr",
      "next-pwa",
      "qrcode.react",
      "recharts",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    liveUrl: "https://pila-silk.vercel.app/",
    repoUrl: "https://github.com/yobb-bit/pila",
    status: "active",
    award: "Won 3rd place at Polytechnic Institute of Tabaco Startup Competition",
    teamSize: "3 people",
    timeline: "Built in 1 week for the competition",
    uiShots: [
      {
        src: "/projects/pila-ui-01.jpg",
        alt: "The PILA login screen",
        caption: "Sign in",
      },
      {
        src: "/projects/pila-ui-02.jpg",
        alt: "The PILA account registration screen",
        caption: "Create an account",
      },
      {
        src: "/projects/pila-ui-03.jpg",
        alt: "Statistics screen showing service time in hours per office",
        caption: "Average service time per office",
      },
      {
        src: "/projects/pila-ui-04.jpg",
        alt: "List of government offices available to queue at",
        caption: "Offices available",
      },
      {
        src: "/projects/pila-ui-05.jpg",
        alt: "Live count of people currently waiting in the queue",
        caption: "Who's currently waiting",
      },
      {
        src: "/projects/pila-ui-06.jpg",
        alt: "A user's own queue ticket after taking one",
        caption: "Your ticket",
      },
    ],
    screenshots: [
      {
        src: "/projects/pila-01.jpg",
        alt: "The team working together on the code during preparation",
        caption: "Preparation — the team coding together",
      },
      {
        src: "/projects/pila-02.jpg",
        alt: "Presenting the PILA app at the startup competition",
        caption: "Presenting PILA at the competition",
      },
      {
        src: "/projects/pila-03.jpg",
        alt: "The team after presenting PILA at the competition",
        caption: "After the presentation",
      },
      {
        src: "/projects/pila-04.jpg",
        alt: "The team on stage receiving the 3rd place award",
        caption: "On stage receiving 3rd place",
      },
      {
        src: "/projects/pila-05.jpg",
        alt: "Certificate of participation from the competition",
        caption: "Certificate of participation",
        ratio: "compact",
      },
    ],
    learned: [
      "Building with Supabase (Auth + RLS) for secure data access",
      "Creating a staff dashboard to manage queues in real-time",
      "Implementing QR code verification for ticket validation",
      "Working as a team under a tight timeline for a competition",
    ],
  },
  {
    slug: "pisoblox",
    title: "Pisoblox",
    tagline: "Roblox items, accounts, and robux marketplace with Filipino-language UI.",
    cover: "/projects/pisoblox-cover.jpg",
    purpose:
      "A marketplace platform for Roblox-related items and accounts, designed with a Filipino-first experience.",
    features: [
      "Listings for items, accounts, and robux",
      "Filipino-language UI",
      "Supabase-backed data and auth",
      "Responsive marketplace interface",
    ],
    tech: [
      "framer-motion",
      "lucide-react",
      "@radix-ui/react-dropdown-menu",
      "tailwind-merge",
      "clsx",
      "@supabase/supabase-js",
    ],
    liveUrl: "https://pisoblox.vercel.app/",
    repoUrl: "https://github.com/yobb-bit/Pisoblox",
    status: "active",
    screenshots: [
      {
        src: "/projects/pisoblox-01.jpg",
        alt: "PisoBlox landing hero with Filipino-language Roblox marketplace search",
        caption: "Landing hero & search",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/pisoblox-02.jpg",
        alt: "PisoBlox 4-step trading guide and seller onboarding CTA",
        caption: "How it works & seller CTA",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/pisoblox-03.jpg",
        alt: "PisoBlox Filipino-language sign-in screen",
        caption: "Sign in flow",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
      {
        src: "/projects/pisoblox-04.jpg",
        alt: "PisoBlox account registration screen",
        caption: "Create an account",
        ratio: "wide",
        width: 1440,
        height: 860,
      },
    ],
  },
  {
    slug: "linkd-design",
    title: "linkd.design",
    tagline: "Your link, your vibe.",
    cover: "/projects/linkd-cover.jpg",
    purpose:
      "A customizable link-in-bio platform with animated effects, custom cursors, and background music to match your personal vibe.",
    features: [
      "Animated link cards and effects",
      "Custom cursor and visual effects",
      "Background music support",
      "Personalizable profile pages",
    ],
    tech: ["next.js", "react", "tailwindcss", "framer-motion"],
    liveUrl: "https://linkd-design.vercel.app/",
    repoUrl: "https://github.com/yobb-bit/linkd-design",
    status: "active",
    screenshots: [
      {
        src: "/projects/linkd-01.jpg",
        alt: "linkd.design profile editor",
        caption: "Profile editor",
        ratio: "wide",
        width: 1600,
        height: 822,
      },
      {
        src: "/projects/linkd-02.jpg",
        alt: "linkd.design dashboard",
        caption: "Dashboard",
        ratio: "wide",
        width: 1600,
        height: 821,
      },
      {
        src: "/projects/linkd-03.jpg",
        alt: "linkd.design live profile preview",
        caption: "Live profile preview",
        ratio: "wide",
        width: 1600,
        height: 823,
      },
      {
        src: "/projects/linkd-04.jpg",
        alt: "linkd.design customization options",
        caption: "Customization options",
        ratio: "wide",
        width: 1600,
        height: 824,
      },
      {
        src: "/projects/linkd-05.jpg",
        alt: "linkd.design published profile page",
        caption: "Published profile",
        ratio: "wide",
        width: 1600,
        height: 824,
      },
      {
        src: "/projects/linkd-06.jpg",
        alt: "linkd.design themes and effects",
        caption: "Themes and effects",
        ratio: "wide",
        width: 1600,
        height: 824,
      },
    ],
  },
];
