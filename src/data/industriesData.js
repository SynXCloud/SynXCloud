// 8 Industry Landing Pages — enriched with visual assets, module deliverables, tech layers, and sector FAQs

export const industriesHubFaqs = [
  {
    q: "Do you customize software workflows for niche operational rules in our industry?",
    a: "Yes. We map user roles, approvals, booking rules, and reporting formats directly around how your business operates rather than forcing rigid off-the-shelf templates."
  },
  {
    q: "Can we start with one focused portal or website and expand later?",
    a: "Yes. Most clients launch a high-impact Phase 1 release—such as a public website, booking portal, or internal MVP—and expand iteratively into automation and analytics."
  },
  {
    q: "Do we retain full source code and domain ownership after delivery?",
    a: "Yes. Every client receives 100% ownership of source code, repositories, design assets, and cloud infrastructure from day one."
  }
];

export const industriesData = [
  {
    slug: "healthcare",
    name: "Healthcare",
    iconName: "HeartPulse",
    heroImage: "/service_uiux_design.png",
    heroImageAlt: "Product designer reviewing clean Healthcare scheduling interface layouts on tablet",
    faqImage: "/service-tech-faq-illustration.jpg",
    seoTitle: "Healthcare Software & Patient Portal Development Services",
    metaDescription:
      "Custom healthcare web portals, appointment scheduling systems, and clinic workflow software engineered with privacy-conscious design by SynXcloud Consultancy Services.",
    headline: "Clear, dependable digital systems for clinics and healthcare providers",
    summary:
      "We help clinics, diagnostic centers, and digital health teams streamline appointment scheduling, patient intake, and internal coordination through calm, accessible software.",
    sectorHighlights: [
      "Online Slot Booking",
      "Mobile Patient Intake",
      "Role-Based Access Control"
    ],
    challenges: [
      "Manual phone bookings and paper intake forms creating front-desk bottlenecks",
      "Cluttered patient portals that confuse elderly or non-technical patients on mobile",
      "Disconnected appointment, follow-up, and staff scheduling records",
      "Need for strict role-based access separation across administrative and clinical views"
    ],
    solutions: [
      {
        title: "Appointment & Scheduling Portals",
        desc: "Clean slot booking, doctor directory views, and automated confirmation workflows.",
        deliverables: [
          "Department & specialist availability calendar",
          "Instant SMS / email booking confirmations",
          "Reschedule & cancellation self-service flow",
          "Front-desk queue & daily schedule board"
        ]
      },
      {
        title: "Structured Digital Intake & Records",
        desc: "Accessible mobile forms and organized visit summaries reducing repetitive manual entry.",
        deliverables: [
          "Large-type mobile-first patient intake forms",
          "Upload support for lab referrals & prescriptions",
          "Searchable patient visit history summary",
          "Automated PDF summary export for staff"
        ]
      },
      {
        title: "Privacy-Conscious Access Controls",
        desc: "Role-based permissions, encrypted transport, and disciplined data handling aligned with your organization's governance policies.",
        deliverables: [
          "Separate admin, receptionist & doctor views",
          "Audit logging on sensitive record updates",
          "TLS encryption & strict input sanitization",
          "Scoped API endpoints with session expiry"
        ]
      }
    ],
    architectureLayers: {
      interface: "React, Next.js & accessible high-contrast Tailwind UI",
      backend: "Node.js / FastAPI REST services & PostgreSQL",
      infrastructure: "HTTPS, isolated role permissions & encrypted backups"
    },
    faqs: [
      {
        q: "Can elderly or first-time patients easily book appointments on mobile?",
        a: "Yes. We prioritize high-contrast typography, large tap targets, short step-by-step intake forms, and minimal clutter so bookings work comfortably on everyday smartphones."
      },
      {
        q: "How do you separate reception staff permissions from practitioner records?",
        a: "We enforce role-based access control at the API layer so front-desk teams manage slots and check-ins while clinical summaries remain restricted to authorized accounts."
      },
      {
        q: "Can you integrate WhatsApp or email reminders for scheduled visits?",
        a: "Yes. Automated booking confirmations, schedule changes, and follow-up reminders can trigger cleanly via email or WhatsApp messaging providers."
      }
    ],
    relatedServices: ["custom-software-development", "ui-ux-design", "mobile-app-development"],
    relatedProjectSlug: "secure-backup-lan"
  },
  {
    slug: "education",
    name: "Education",
    iconName: "GraduationCap",
    heroImage: "/insights/global-web-cloud-delivery.jpg",
    heroImageAlt: "Educator and technical coordinator collaborating over live course scheduling on laptop",
    faqImage: "/service-tech-faq-illustration.jpg",
    seoTitle: "Education Web Portals & EdTech Software Development",
    metaDescription:
      "Custom educational websites, student portals, course platforms, and administrative web tools built by SynXcloud Consultancy Services.",
    headline: "Accessible learning platforms and institutional web portals",
    summary:
      "We design and develop intuitive websites, admissions portals, and learning management tools for training institutes, edtech startups, and academic organizations.",
    sectorHighlights: [
      "Course Discovery Sites",
      "Student Cohort Portals",
      "Low-Bandwidth Mobile UX"
    ],
    challenges: [
      "Outdated institutional websites that make course discovery and admissions enquiries difficult",
      "Fragmented tools for registrations, announcements, schedules, and student resources",
      "Poor performance on low-bandwidth mobile connections used by students"
    ],
    solutions: [
      {
        title: "Admissions & Course Discovery Sites",
        desc: "Clear program directories, structured eligibility details, and frictionless enquiry forms.",
        deliverables: [
          "Filterable course & batch catalog pages",
          "Online enquiry & prospectus request flows",
          "Campus announcement & notice board",
          "SEO-structured academic program metadata"
        ]
      },
      {
        title: "Student & Cohort Portals",
        desc: "Centralized schedules, downloadable materials, event registrations, and progress tracking.",
        deliverables: [
          "Student sign-in & cohort timetable view",
          "Study resource library & assignment briefs",
          "Workshop, seminar & event registration pass",
          "Instructor announcement broadcasts"
        ]
      },
      {
        title: "Lightweight Mobile-First Engineering",
        desc: "Fast-loading pages that remain usable across entry-level smartphones and varying network speeds.",
        deliverables: [
          "Code-split frontend bundles under strict budgets",
          "Compressed responsive images & fast caching",
          "Accessible keyboard & screen-reader markup",
          "Reliable form validation on slow networks"
        ]
      }
    ],
    architectureLayers: {
      interface: "React / Next.js fast-loading student & faculty portals",
      backend: "Node.js or Django / FastAPI with role-scoped APIs",
      infrastructure: "CDN asset delivery, Cloud Storage & PostgreSQL"
    },
    faqs: [
      {
        q: "Can existing spreadsheets of courses and student batches be imported?",
        a: "Yes. We build CSV/JSON import utilities and clean admin forms so non-technical staff can update batches, notices, and course pages effortlessly."
      },
      {
        q: "Will the platform work well for students on mobile data connections?",
        a: "Yes. We use route-level code splitting, compressed assets, and lean markup to keep page weights light on 3G/4G mobile connections."
      },
      {
        q: "Can you add event registrations or certificate verification?",
        a: "Yes. We regularly integrate campus event ticketing, QR check-in passes, and verifiable student completion records."
      }
    ],
    relatedServices: ["web-development", "custom-software-development", "search-engine-optimization"],
    relatedProjectSlug: "b2b-fleet-rental-network"
  },
  {
    slug: "retail",
    name: "Retail & E-commerce",
    iconName: "Store",
    heroImage: "/insights/mobile-ecommerce-checkout.jpg",
    heroImageAlt: "Customer testing a responsive mobile retail product and checkout screen",
    faqImage: "/packages-faq-illustration.jpg",
    seoTitle: "Retail & E-commerce Software Development Services",
    metaDescription:
      "Custom online storefronts, self-checkout prototypes, and retail operations tools built by SynXcloud Consultancy Services.",
    headline: "Fast digital commerce and smarter retail customer experiences",
    summary:
      "From boutique online storefronts to scan-and-pay retail tools, we help retail brands sell smoothly online and streamline in-store checkout workflows.",
    sectorHighlights: [
      "Fast Mobile Checkouts",
      "QR Self-Checkout Flows",
      "Unified Catalog Dashboards"
    ],
    challenges: [
      "Slow e-commerce templates causing cart abandonment on mobile devices",
      "Disconnected inventory updates between online listings and physical store stock",
      "Queue congestion during peak retail hours"
    ],
    solutions: [
      {
        title: "Custom E-commerce Storefronts",
        desc: "Clean merchandising, fast category filtering, and streamlined mobile checkout.",
        deliverables: [
          "Instant facet filtering by size, category & price",
          "Friction-free guest & saved checkout flows",
          "Razorpay / Stripe gateway integration",
          "SEO product schema & open-graph previews"
        ]
      },
      {
        title: "Self-Checkout & QR Cart Workflows",
        desc: "Mobile scan-and-pay prototypes like Cashierless Shop built to reduce queue wait times.",
        deliverables: [
          "In-app barcode / QR product scanner",
          "Live running cart & digital tax breakdown",
          "Instant digital receipt QR verification",
          "Store attendant exit verification view"
        ]
      },
      {
        title: "Catalog & Order Dashboards",
        desc: "Centralized tools for updating products, pricing, and fulfillment statuses.",
        deliverables: [
          "SKU inventory counts & low-stock alerts",
          "Order tracking & shipping status updates",
          "Discount rules & seasonal promo banners",
          "Sales & top-product reporting exports"
        ]
      }
    ],
    architectureLayers: {
      interface: "Custom React storefront / Shopify / WooCommerce",
      backend: "Node.js or Commerce APIs with webhook inventory sync",
      infrastructure: "Edge-cached product media & secure payment webhooks"
    },
    faqs: [
      {
        q: "Should our retail store use WooCommerce, Shopify, or a custom build?",
        a: "For standard catalogs, WooCommerce or Shopify launches quickly and keeps management simple. When you need custom pricing rules, POS sync, or unique mobile checkout UX, a custom storefront excels."
      },
      {
        q: "Can you optimize an existing slow WooCommerce or Shopify site?",
        a: "Yes. We audit bloated plugins, defer heavy scripts, compress catalog photography, and streamline mobile cart and checkout steps."
      },
      {
        q: "Which payment gateways do you integrate?",
        a: "We work with Razorpay, Cashfree, Stripe, PayPal, and UPI-enabled Indian and international payment flows."
      }
    ],
    relatedServices: ["ecommerce-development", "mobile-app-development", "digital-marketing"],
    relatedProjectSlug: "stylekart"
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    iconName: "Building2",
    heroImage: "/insights/global-web-cloud-delivery.jpg",
    heroImageAlt: "Hospitality reservation interface and responsive property portal experience",
    faqImage: "/service-growth-faq-illustration.jpg",
    seoTitle: "Hospitality & Booking Platform Development Services",
    metaDescription:
      "Custom accommodation booking websites, property directories, and guest reservation platforms developed by SynXcloud Consultancy Services.",
    headline: "Direct booking experiences that showcase properties with clarity",
    summary:
      "We build responsive accommodation websites, stay marketplaces, and event booking portals that help hospitality brands attract direct reservations.",
    sectorHighlights: [
      "Commission-Free Bookings",
      "Date & Guest Filtering",
      "Fast Property Galleries"
    ],
    challenges: [
      "Heavy reliance on high-commission third-party aggregators",
      "Slow image-heavy property pages that frustrate mobile travelers",
      "Manual booking inquiries across messaging apps without availability clarity"
    ],
    solutions: [
      {
        title: "Accommodation & Stay Marketplaces",
        desc: "Curated search, date/guest filtering, and clear property detail views tailored for hospitality brands.",
        deliverables: [
          "Check-in / check-out date & guest filters",
          "Category collections & regional location pages",
          "High-trust property & amenity detail screens",
          "Transparent nightly & total stay breakdown"
        ]
      },
      {
        title: "Direct Reservation & Enquiry Flows",
        desc: "Streamlined booking requests and payment workflows designed for mobile travelers.",
        deliverables: [
          "Direct reservation form without OTA fees",
          "Instant booking summary on WhatsApp & email",
          "Host / property manager enquiry console",
          "Calendar availability blocking controls"
        ]
      },
      {
        title: "Optimized Property Media Delivery",
        desc: "Lazy-loaded architectural photography that preserves visual richness without slowing load times.",
        deliverables: [
          "Responsive WebP/JPG progressive galleries",
          "Aspect-locked cards preventing layout shift",
          "Interactive room comparison tabs",
          "Local travel SEO & map embedding"
        ]
      }
    ],
    architectureLayers: {
      interface: "Visual React / Next.js booking & showcase UI",
      backend: "Availability & reservation API with PostgreSQL",
      infrastructure: "CDN image optimization & automated enquiry alerts"
    },
    faqs: [
      {
        q: "How can our boutique resort or homestay capture more direct bookings?",
        a: "By pairing fast mobile property pages with transparent room availability, clear location SEO, and a two-step direct enquiry or payment checkout without middleman commissions."
      },
      {
        q: "Will large architectural photos slow down the website on mobile?",
        a: "No. We use properly sized aspect-locked containers, modern image compression, and below-the-fold lazy loading to keep Core Web Vitals crisp."
      },
      {
        q: "Can property managers update room tariffs and availability themselves?",
        a: "Yes. Every booking platform or hospitality site includes an intuitive admin panel or WordPress dashboard for instant rate and date updates."
      }
    ],
    relatedServices: ["web-development", "ui-ux-design", "search-engine-optimization"],
    relatedProjectSlug: "b2b-fleet-rental-network"
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    iconName: "Home",
    heroImage: "/insights/technical-seo-core-web-vitals.jpg",
    heroImageAlt: "Real estate search visibility and property portal performance analytics on laptop",
    faqImage: "/service-growth-faq-illustration.jpg",
    seoTitle: "Real Estate Website & Property Portal Development",
    metaDescription:
      "Custom property listing websites, interactive search filters, and lead capture portals for real estate agencies and developers.",
    headline: "Credible property portals built for search visibility and qualified leads",
    summary:
      "We help real estate brokerages, property managers, and developers present listings clearly, capture buyer/tenant enquiries, and manage property portfolios.",
    sectorHighlights: [
      "Multi-Facet Property Search",
      "Advisor Lead Routing",
      "Regional SEO Architecture"
    ],
    challenges: [
      "Generic listing sites that fail to filter accurately by neighborhood, budget, or property type",
      "Unstructured buyer enquiries lost across scattered spreadsheets and phone calls",
      "Poor local search structure limiting organic discovery for key developments"
    ],
    solutions: [
      {
        title: "Structured Property Directories",
        desc: "Fast filtering by location, price range, property category, and amenities.",
        deliverables: [
          "Instant search by neighborhood, BHK & budget",
          "Floor plans, brochure downloads & galleries",
          "Interactive neighborhood & transit highlights",
          "Ready-to-move vs. upcoming project status tags"
        ]
      },
      {
        title: "Lead Capture & Agent Routing",
        desc: "Property-specific viewing request forms routed directly to the responsible advisor.",
        deliverables: [
          "Site-visit booking form on every listing",
          "Lead tagging by property ID & budget band",
          "Automated WhatsApp & email lead handoff",
          "Follow-up status tracking in team dashboard"
        ]
      },
      {
        title: "Local SEO Foundations",
        desc: "Clean URL hierarchies and metadata supporting regional property searches.",
        deliverables: [
          "Location-focused clean canonical URLs",
          "Structured real estate schema & rich previews",
          "Fast mobile image galleries with low CLS",
          "Google Search Console & sitemap automation"
        ]
      }
    ],
    architectureLayers: {
      interface: "React / Next.js or custom WordPress property portal",
      backend: "Structured property filter API & CRM webhook routing",
      infrastructure: "Search-indexed SSR/SSG pages & CDN media storage"
    },
    faqs: [
      {
        q: "Can buyers filter properties instantly without full page reloads?",
        a: "Yes. We build client-side and indexed API filtering so users can toggle neighborhoods, property types, and budgets smoothly on mobile and desktop."
      },
      {
        q: "How do buyer enquiries reach our sales agents quickly?",
        a: "Enquiries submit straight into your inbox, WhatsApp desk, or CRM with the exact property title, URL, and buyer contact preferences attached."
      },
      {
        q: "Do you build brochure download and site-visit booking flows?",
        a: "Yes. Visitors can book site visits directly or request floor-plan PDFs through frictionless lead forms."
      }
    ],
    relatedServices: ["web-development", "search-engine-optimization", "custom-software-development"],
    relatedProjectSlug: "b2b-fleet-rental-network"
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Coordination",
    iconName: "Truck",
    heroImage: "/insights/practical-ai-automation.jpg",
    heroImageAlt: "Operations engineer reviewing dispatch workflow graph and real-time logs on ultrawide monitor",
    faqImage: "/service-ai-cloud-faq-illustration.jpg",
    seoTitle: "Logistics & Resource Coordination Software Development",
    metaDescription:
      "Custom dispatch portals, surplus redistribution workflows, and operational tracking web apps by SynXcloud Consultancy Services.",
    headline: "Organized coordination platforms for dispatch and resource movement",
    summary:
      "We build structured tracking portals, pickup scheduling interfaces, and partner coordination tools that replace fragmented phone calls and spreadsheets.",
    sectorHighlights: [
      "Dispatch & Matching Portals",
      "Field Milestone Screens",
      "Automated Webhook Alerts"
    ],
    challenges: [
      "Manual scheduling of pickups and deliveries causing missed handoffs",
      "Lack of real-time status visibility across donors, warehouses, and field teams",
      "Error-prone spreadsheet tracking across multi-party workflows"
    ],
    solutions: [
      {
        title: "Dispatch & Matching Workflows",
        desc: "Role-based portals coordinating fleet listings, requests, and pickup statuses across teams.",
        deliverables: [
          "Supply / inventory availability board",
          "Pickup & route assignment workflows",
          "Multi-party approval & handoff verification",
          "Delay & exception alert queues"
        ]
      },
      {
        title: "Partner & Field Web Apps",
        desc: "Clean mobile-accessible status screens for updating pickup and delivery milestones.",
        deliverables: [
          "Mobile-friendly checkpoint status updates",
          "Digital proof-of-pickup & delivery notes",
          "Offline-tolerant queue for spotty coverage",
          "Shift & vehicle assignment overview"
        ]
      },
      {
        title: "Automated Status Notifications",
        desc: "Email and webhook alerts keeping stakeholders aligned when handoffs occur.",
        deliverables: [
          "Instant dispatch & arrival email triggers",
          "CRM / ERP webhook data synchronization",
          "Automated daily operations summary digest",
          "Clear audit log per shipment reference"
        ]
      }
    ],
    architectureLayers: {
      interface: "Role-scoped React operator & mobile field views",
      backend: "Event-driven Node.js / Python FastAPI & PostgreSQL",
      infrastructure: "Dockerized APIs, queue workers & cloud monitoring"
    },
    faqs: [
      {
        q: "Can drivers or field coordinators update delivery status from phones?",
        a: "Yes. Field web screens are intentionally designed for single-handed mobile usage with large action buttons and fast status confirmation."
      },
      {
        q: "Can your coordination platform replace our manual Excel dispatch trackers?",
        a: "Yes. We convert multi-tab spreadsheets into clean role-based web workflows with searchable history and CSV export whenever needed."
      },
      {
        q: "Does the system support automated stakeholder notifications?",
        a: "Yes. Status changes can automatically notify senders, warehouse coordinators, or customers via email or messaging webhooks."
      }
    ],
    relatedServices: ["custom-software-development", "ai-automation", "cloud-devops"],
    relatedProjectSlug: "b2b-fleet-rental-network"
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    iconName: "Landmark",
    heroImage: "/insights/custom-software-vs-saas.jpg",
    heroImageAlt: "Advisory leaders reviewing structured financial system architecture in glass office",
    faqImage: "/service-ai-cloud-faq-illustration.jpg",
    seoTitle: "Financial Services Web Platforms & Custom Software",
    metaDescription:
      "Credible corporate websites, client onboarding portals, and automated workflow software for financial advisors and fintech businesses.",
    headline: "Trustworthy digital presence and structured client portals",
    summary:
      "We help financial advisories, accounting practices, and fintech startups build credible websites, structured client intake flows, and clean internal tooling.",
    sectorHighlights: [
      "Executive Corporate Presence",
      "Client Onboarding Portals",
      "Automated Reporting Pipelines"
    ],
    challenges: [
      "Dated corporate websites that undermine trust with prospective commercial clients",
      "Manual document collection and client onboarding via back-and-forth emails",
      "Need for clean auditability, input validation, and access control in internal portals"
    ],
    solutions: [
      {
        title: "Executive Corporate Websites",
        desc: "Minimal, authoritative web design communicating clarity and professionalism.",
        deliverables: [
          "Trust-focused practice & advisory pages",
          "Service capability & leadership credentials",
          "Consultation booking & enquiry qualification",
          "Technical SEO & privacy policy compliance UI"
        ]
      },
      {
        title: "Client Intake & Advisory Portals",
        desc: "Structured onboarding forms, document checklists, and status dashboards.",
        deliverables: [
          "Step-by-step KYC & onboarding checklists",
          "Structured client file exchange statuses",
          "Role-isolated advisor & client dashboards",
          "Strict server-side validation & audit trails"
        ]
      },
      {
        title: "Workflow & Reporting Automation",
        desc: "Clean API integrations reducing repetitive administrative preparation.",
        deliverables: [
          "Automated client onboarding email sequences",
          "CRM & billing tool API synchronization",
          "Structured spreadsheet/report generation",
          "Predictable validation before any action"
        ]
      }
    ],
    architectureLayers: {
      interface: "Crisp Manrope/Inter corporate portals & dashboards",
      backend: "Typed Node.js / Python APIs with schema validation",
      infrastructure: "Encrypted cloud hosting, automated backups & SSL"
    },
    faqs: [
      {
        q: "How do you ensure websites for accounting or advisory firms feel trustworthy?",
        a: "We avoid loud marketing gimmicks and focus on structured typography, clear service breakdowns, transparent contact points, and factual credentials."
      },
      {
        q: "Can we automate client document checklists instead of chasing emails?",
        a: "Yes. We build clean client portals showing required onboarding steps, uploaded statuses, and automated follow-up reminders."
      },
      {
        q: "Do we keep full control of our domain, client database, and cloud account?",
        a: "Always. All repositories, cloud infrastructure, and domains are provisioned under your organization's full ownership."
      }
    ],
    relatedServices: ["web-development", "custom-software-development", "cloud-devops"],
    relatedProjectSlug: "b2b-fleet-rental-network"
  },
  {
    slug: "startups",
    name: "Startups",
    iconName: "Rocket",
    heroImage: "/insights/post-launch-cloud-maintenance.jpg",
    heroImageAlt: "Startup engineer monitoring live production build pipeline and application uptime",
    faqImage: "/service-tech-faq-illustration.jpg",
    seoTitle: "Startup MVP & Product Engineering Partner | SynXcloud Consultancy Services",
    metaDescription:
      "Launch-ready MVP development, UI/UX design, and scalable web/mobile engineering for startups worldwide from SynXcloud Consultancy Services.",
    headline: "Move from product concept to launch-ready software without technical shortcuts",
    summary:
      "We partner with early-stage founders and growing startups to scope practical MVPs, design crisp user experiences, and ship maintainable web and mobile products.",
    sectorHighlights: [
      "Focused V1 MVP Scope",
      "Launch-Ready Full-Stack",
      "100% IP & Code Handover"
    ],
    challenges: [
      "Balancing limited early-stage runway with the need for reliable, demo-ready software",
      "Over-scoped feature lists delaying real user feedback by months",
      "Fragile prototype codebases that break as soon as early customers sign up"
    ],
    solutions: [
      {
        title: "Focused MVP Scoping",
        desc: "Prioritizing the core user journey that proves value quickly while deferring non-essential complexity.",
        deliverables: [
          "Core V1 vs. V2 feature prioritization matrix",
          "Clickable UI flow & architecture diagram",
          "Milestone-driven sprint launch schedule",
          "Clear budget guardrails before coding"
        ]
      },
      {
        title: "Clean Full-Stack Execution",
        desc: "Modern React, Node.js, Python, and cloud-ready foundations built to scale cleanly into V2.",
        deliverables: [
          "Modular React / Next.js & TypeScript UI",
          "REST / GraphQL APIs with relational schemas",
          "Authentication, billing & analytics wiring",
          "Shared GitHub repo with CI build checks"
        ]
      },
      {
        title: "Launch Website & Conversion Funnel",
        desc: "Pairing your product build with a clear, search-ready marketing website.",
        deliverables: [
          "High-conversion SaaS landing & pricing page",
          "Early-access waitlist or demo request flow",
          "Core Web Vitals & technical SEO setup",
          "Post-launch iteration & scaling support"
        ]
      }
    ],
    architectureLayers: {
      interface: "React / Next.js / React Native modular components",
      backend: "Node.js / FastAPI & PostgreSQL built for clean scale",
      infrastructure: "Docker, GitHub Actions CI/CD & AWS / Cloudflare"
    },
    faqs: [
      {
        q: "How fast can we ship a usable V1 MVP to show early customers or investors?",
        a: "By scoping strictly around the core user loop—instead of building non-essential edge features early—founders typically launch a clean V1 within 4–8 weeks depending on complexity."
      },
      {
        q: "Will we be locked into SynXcloud Consultancy Services if we hire an in-house CTO later?",
        a: "Never. We write readable code in mainstream stacks (React, Node.js, Python, PostgreSQL) inside your GitHub repository with clear documentation for any future team."
      },
      {
        q: "Can you support both our SaaS web app and marketing landing site?",
        a: "Yes. Many startups pair our MVP engineering with a fast, search-ready launch website and ongoing maintenance retainer."
      }
    ],
    relatedServices: ["custom-software-development", "ui-ux-design", "mobile-app-development"],
    relatedProjectSlug: "safe-alert"
  }
];
