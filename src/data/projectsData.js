// Portfolio & Project Showcase Data
// Clearly distinguishes Client Projects, Selected Work, Product Demonstrations, Internal Projects, and Open Source Products.

export const projectsData = [
  {
    slug: "secure-backup-lan",
    title: "Secure Backup System with LAN & CRM",
    label: "Client Project",
    category: "Enterprise Software",
    filterCategories: ["Enterprise Software", "SaaS", "Web Development"],
    image: "/projects/secure-backup-lan.jpg",
    shortDescription:
      "Automated daily LAN file backup system syncing every client workstation file securely to the central office server, paired with integrated CRM operations software.",
    overview:
      "Secure-Backup-System-with-LAN combines automated daily endpoint-to-server file synchronization over local area networks with an integrated CRM management workspace for client accounts, leads, and follow-up tracking.",
    objective:
      "Eliminate manual USB backups and scattered client spreadsheets by automatically backing up client computer files to the central server daily alongside structured CRM workflows.",
    businessProblem:
      "Small and mid-sized offices frequently lose updated client files on individual employee PCs and struggle to keep customer follow-ups, invoices, and project documents centralized.",
    solution:
      "We engineered an automated daily incremental LAN sync agent with integrity hashing paired with a clean web-based CRM dashboard for managing client contacts, lead stages, and server backup health.",
    features: [
      "Automated daily scheduled synchronization of client PC files to central LAN server",
      "Incremental file diff detection & checksum verification for safe daily updates",
      "Integrated CRM pipeline tracking leads, client accounts, follow-ups & proposals",
      "Server status dashboard showing connected workstations, logs & restore history"
    ],
    techStack: ["Python", "React", "Node.js", "LAN Sync Architecture", "CRM Modules"],
    scopeNote:
      "Client Project — Automated daily LAN file backup solution paired with operational CRM software.",
    liveUrl: null,
    liveLabel: null
  },
  {
    slug: "stylekart",
    title: "StyleKart — Multi-Category Fashion E-Commerce",
    label: "E-Commerce Platform",
    category: "E-commerce",
    filterCategories: ["E-commerce", "Web Development", "SaaS"],
    image: "/projects/stylekart-ecommerce.jpg",
    shortDescription:
      "A modern multi-category fashion e-commerce platform featuring product search, curated seasonal collections, wishlist management, instant cart checkout, and promotional deal flows.",
    overview:
      "StyleKart is a full-featured online fashion storefront designed to handle broad apparel and accessory catalogs—spanning Men, Women, Kids, Footwear, Eyewear, and Bags—with rapid product discovery and dependable checkout workflows.",
    objective:
      "Deliver an inviting, high-converting retail storefront with instant keyword search, clean category browsing, wishlist saving, real-time cart tracking, and transparent order guarantees.",
    businessProblem:
      "Growing apparel retailers often suffer from cluttered storefront templates, slow catalog filtering on mobile screens, and checkout drop-offs caused by hidden shipping or return policies.",
    solution:
      "We structured clean mega-menu navigation, visual category shortcuts, high-contrast seasonal campaign banners, live cart and wishlist counters, and a streamlined secure checkout pipeline.",
    features: [
      "Unified search bar across apparel, footwear, bags, and accessories catalogs",
      "Clean multi-category filtering with Sign In, Wishlist & live Cart indicators",
      "Promotional collection carousels, deal badges & Top Picks merchandising",
      "Trust bar displaying shipping rules, 7-day easy returns & encrypted checkout"
    ],
    techStack: ["React", "Tailwind CSS", "Node.js", "REST API", "Payment Integration"],
    scopeNote:
      "E-Commerce Platform — Multi-category online fashion retail storefront built for fast search, merchandising, and conversion.",
    liveUrl: null,
    liveLabel: null
  },
  {
    slug: "safe-alert",
    title: "Safe Alert — Women & Driver SOS App",
    label: "Mobile Application",
    category: "Mobile Applications",
    filterCategories: ["Mobile Applications", "SaaS"],
    image: "/projects/safe-alert.jpg",
    shortDescription:
      "Women's safety and driver emergency SOS mobile application built for instant 3-second panic triggers, live GPS location sharing, nearby police/hospital/ambulance helplines, and trusted contact alerts.",
    overview:
      "Safe Alert is an emergency response mobile application designed for women commuters and vehicle drivers facing personal safety threats or roadside accidents, delivering rapid SOS activation and real-time location sharing in one uncluttered mobile interface.",
    objective:
      "Minimize critical response delays during emergencies by providing a tactile 3-second hold-to-call SOS trigger alongside one-tap access to nearby police stations, hospitals, ambulances, and pre-saved family emergency contacts.",
    businessProblem:
      "During high-stress safety incidents or car accidents, standard dialers and map apps require too many taps to pinpoint a user's exact location, find the closest emergency responders, and notify personal contacts simultaneously.",
    solution:
      "We engineered a high-contrast emergency mobile workspace featuring a press-and-hold 3-second SOS panic alert card, live GPS coordinate broadcasting, searchable local helpline cards (Police, Hospital, Ambulance), and quick-add trusted contact circles.",
    features: [
      "3-second press-and-hold SOS trigger preventing accidental misfires while ensuring rapid response",
      "Real-time live GPS location sharing with trusted emergency contacts & roadside responders",
      "Quick-lookup directory of nearby Police Stations, Hospitals, and Ambulance helplines",
      "Dedicated Women's Safety & Driver Accident protection workflows ready for Play Store distribution"
    ],
    techStack: ["React Native", "Node.js", "Geolocation API", "Push Notifications", "Google Play Ready"],
    scopeNote:
      "Mobile Application — Women's safety and driver car-accident SOS mobile app with live location sharing and emergency helpline routing.",
    liveUrl: null,
    liveLabel: null
  },
  {
    slug: "titan-gym",
    title: "Titan Gym",
    label: "Client Project",
    category: "Web Development",
    filterCategories: ["Web Development", "SaaS"],
    image: "/projects/titan-gym.jpg",
    shortDescription:
      "A high-impact fitness & gym platform featuring interactive membership plans, trainer showcases, a built-in BMI calculator, and member onboarding flows.",
    overview:
      "Titan Gym (titan-gym-eight.vercel.app) is a modern web platform engineered for fitness studios and athletic facilities seeking a bold brand identity paired with interactive conversion utilities.",
    objective:
      "Deliver an energetic, mobile-responsive gym website featuring clear membership comparisons, trainer profiles, an interactive BMI calculator, facility gallery, and free-trial sign-ups.",
    businessProblem:
      "Local gyms and athletic clubs often lose prospective members due to slow, outdated brochure pages lacking clear pricing plans or interactive fitness assessment tools.",
    solution:
      "We crafted a high-contrast dark-slate and electric-lime interface highlighting transparent membership tiers, certified coach profiles, an instant client-side BMI calculator widget, and friction-free trial booking.",
    features: [
      "Bold responsive hero showcase with direct free-trial & plan navigation",
      "Interactive built-in BMI calculator tool for visitor engagement",
      "Clear membership pricing plans, trainer roster & facility photo gallery",
      "Fast static edge deployment with responsive mobile-first ergonomics"
    ],
    techStack: ["React", "Tailwind CSS", "Interactive BMI Tool", "Vercel Edge"],
    scopeNote:
      "Client Project — Live fitness web platform combining dark athletic visual identity with interactive BMI & membership onboarding.",
    liveUrl: "https://titan-gym-eight.vercel.app/",
    liveLabel: "Visit Live Website"
  },
  {
    slug: "b2b-fleet-rental-network",
    title: "LuxFleet B2B — Global Luxury Mobility & Fleet Network",
    label: "Client Project",
    category: "Enterprise Software",
    filterCategories: ["Enterprise Software", "SaaS", "Web Development", "Mobile Applications"],
    image: "/projects/drivegrid-fleet.jpg",
    shortDescription:
      "A multi-region car rental marketplace and confidential B2B vendor inventory network spanning web, mobile app, doorstep delivery, and corporate fleet subscriptions.",
    overview:
      "Engineered for luxury automotive mobility across the Gulf region and major global hubs, this platform powers both consumer bookings (daily rentals, monthly subscriptions, doorstep delivery) and an anonymous B2B vendor-to-vendor vehicle sharing exchange.",
    objective:
      "Enable rental agencies and fleet operators to search partner vehicle availability across cities and airports in real time without exposing supplier identities, direct contacts, or internal commission structures.",
    businessProblem:
      "Independent rental vendors frequently lose fulfillment bookings when specific luxury or SUV models are out of stock locally, while manual sub-leasing risks exposing supplier relationships and pricing margins.",
    solution:
      "We built a dual-sided booking engine with date/location search, category filters (Sedans, SUVs, Electric, Sports), isolated B2B vendor identity masking, automated damage/payout workflows, and a synced mobile experience.",
    features: [
      "Location & pick-up/return booking search with instant day-count & category filtering",
      "Privacy-first B2B vendor exchange hiding supplier identities & commission margins",
      "Daily, long-term monthly subscription, corporate fleet & white-glove doorstep delivery flows",
      "Cross-platform web booking portal paired with mobile fleet companion workflows"
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "B2B Vendor API", "Mobile Companion"],
    scopeNote:
      "Client Project — Privacy-preserving B2B fleet network & car rental booking platform (client identity kept confidential under NDA).",
    liveUrl: null,
    liveLabel: null
  },
  {
    slug: "tryimposter",
    title: "Imposter",
    label: "Open Source Product",
    category: "AI & Automation",
    filterCategories: ["AI & Automation", "SaaS", "Web Development", "Mobile Applications"],
    image: "/projects/tryimposter.jpg",
    shortDescription:
      "An undetectable open-source multi-LLM companion built across desktop app, web platform (tryimposter.site), and mobile companion for critical live calls and assessments.",
    overview:
      "Imposter (tryimposter.site) is our open-source multi-platform AI assistant ecosystem engineered to run silently across desktop, web, and mobile devices during high-stakes live technical calls, interviews, and structured assessments.",
    objective:
      "Deliver an always-on-top stealth desktop companion, an authoritative product website, and a synced mobile interface supporting both cloud LLMs (OpenRouter) and completely offline local inference via Ollama.",
    businessProblem:
      "Conventional browser AI tools are clumsy to switch between during live conversations, expose screen clutter during screen sharing, and force single-provider cloud lock-in without privacy controls.",
    solution:
      "We engineered an isolated multi-process desktop overlay with OS-level screen-share exclusion, paired with the tryimposter.site web hub, local API key isolation, live audio transcription, OCR screen capture, and a responsive mobile companion view.",
    features: [
      "Frameless ghost overlay invisible to screen-sharing & recording apps",
      "Unified multi-LLM routing across cloud APIs (OpenRouter) & offline Ollama",
      "Real-time audio transcription paired with screen snip OCR context extraction",
      "Cross-platform open-source ecosystem across desktop app, web portal & mobile app"
    ],
    techStack: ["Electron", "React", "Node.js", "Multi-LLM / Ollama", "Desktop · Web · Mobile"],
    scopeNote:
      "Open Source Product — Built by SynXcloud Consultancy Services across desktop stealth application, tryimposter.site web platform, and mobile companion.",
    liveUrl: "https://www.tryimposter.site",
    liveLabel: "Visit tryimposter.site"
  }
];

export const projectFilterCategories = [
  "All",
  "Web Development",
  "E-commerce",
  "SaaS",
  "AI & Automation",
  "Mobile Applications",
  "Enterprise Software"
];
