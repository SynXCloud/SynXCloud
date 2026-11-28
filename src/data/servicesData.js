// 10 distinct service pages aligned with Phase 4.B & Phase 5 keyword-to-URL mapping

export const servicesData = [
  {
    slug: "web-development",
    title: "Web Development Services",
    shortTitle: "Web Development",
    category: "Web Platforms",
    iconName: "Globe",
    homeFeatured: true,
    seoTitle: "Custom Website Development Services & Corporate Web Design",
    metaDescription:
      "Responsive corporate websites, web portals, and custom web applications engineered for speed, accessibility, and search visibility by SynXcloud Consultancy Services.",
    heroHeadline: "Custom websites engineered for clarity, speed, and conversion",
    heroSubtitle:
      "We design and build responsive business websites and web portals that communicate credibility, load rapidly across devices, and turn visitors into qualified enquiries.",
    introduction:
      "Your website shapes how prospective buyers, partners, and enterprise teams judge your organization within seconds. Rather than forcing your brand into bloated off-the-shelf themes, SynXcloud Consultancy Services builds custom web platforms with clean information architecture, semantic HTML, and fast frontends.",
    problemsSolved: [
      "Slow, template-heavy websites that fail Core Web Vitals and lose mobile visitors",
      "Broken responsive layouts or confusing navigation that hides core service offerings",
      "Generic copy and weak call-to-action paths that generate few qualified leads",
      "Fragile codebases that make simple page or content updates risky"
    ],
    solutions: [
      {
        title: "Conversion-Focused Information Architecture",
        desc: "Page structures and user journeys mapped directly to how prospective clients evaluate your services."
      },
      {
        title: "Modern Frontend Engineering",
        desc: "React, Next.js, and TypeScript builds delivering crisp typography, accessible controls, and fast navigation."
      },
      {
        title: "Built-In Technical SEO",
        desc: "Clean semantic headings, canonical tags, XML sitemaps, schema markup, and optimized media delivery."
      },
      {
        title: "Analytics & Enquiry Integration",
        desc: "Validated lead capture forms connected to reliable email or CRM workflows with accurate conversion tracking."
      }
    ],
    capabilities: [
      "Responsive mobile-first layouts across desktop, tablet, and mobile",
      "Accessible keyboard navigation and WCAG-conscious contrast",
      "Modular component libraries for consistent future expansion",
      "Clean CMS or structured data integration for easy updates",
      "Optimized images, lazy loading, and bundle splitting",
      "HTTPS, DNS, and production cloud deployment setup"
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "WordPress", "Webflow", "Node.js"],
    useCases: [
      {
        title: "B2B Corporate & Consultancy Websites",
        desc: "Multi-page digital presence presenting services, industries, case work, and structured enquiry funnels."
      },
      {
        title: "Product Launch & SaaS Marketing Sites",
        desc: "Fast landing pages, interactive product previews, and documentation hubs built for user acquisition."
      },
      {
        title: "Customer & Partner Web Portals",
        desc: "Authenticated web interfaces connecting clients with project updates, bookings, or resources."
      }
    ],
    relatedProjectSlugs: ["secure-backup-lan", "stylekart", "b2b-fleet-rental-network"],
    faqs: [
      {
        q: "How long does a custom business website take to build?",
        a: "Most corporate and service websites take three to six weeks from discovery through QA and launch, depending on page count and integrations."
      },
      {
        q: "Can we update pages and content after launch?",
        a: "Yes. We organize content cleanly in modular structures or connect a lightweight CMS based on how frequently your team publishes updates."
      },
      {
        q: "Will our website be mobile-friendly and SEO-ready?",
        a: "Yes. Every site is engineered mobile-first with clean URLs, unique titles and meta descriptions, semantic headings, and fast asset loading."
      }
    ]
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Software & SaaS Engineering",
    iconName: "Code2",
    homeFeatured: true,
    seoTitle: "Custom Software Development Company | SaaS & Business Systems",
    metaDescription:
      "Bespoke web applications, SaaS platforms, REST APIs, and internal business software developed by SynXcloud Consultancy Services for growing teams worldwide.",
    heroHeadline: "Bespoke software engineered around your operational workflows",
    heroSubtitle:
      "We build maintainable web applications, multi-user SaaS platforms, API integrations, and internal management systems tailored to how your business works.",
    introduction:
      "When spreadsheets, disconnected SaaS subscriptions, and manual handoffs slow down daily operations, custom software creates a lasting operational advantage. SynXcloud Consultancy Services engineers clean backend services, structured databases, and intuitive interfaces built specifically around your requirements.",
    problemsSolved: [
      "Manual data re-entry across disconnected spreadsheets and legacy tools",
      "Rigid commercial software that forces teams into awkward operational workarounds",
      "Lack of role-based permissions, audit visibility, or unified dashboards",
      "Technical debt from rushed prototypes that cannot support new users"
    ],
    solutions: [
      {
        title: "SaaS & Multi-Tenant Applications",
        desc: "Account management, role-based access control, billing integrations, and clean tenant data separation."
      },
      {
        title: "Internal Portals, CRM & Operations Tools",
        desc: "Custom booking engines, resource allocation platforms, and workflow management systems."
      },
      {
        title: "API Development & Third-Party Integrations",
        desc: "Dependable REST and GraphQL services connecting payment gateways, ERPs, CRMs, and external providers."
      },
      {
        title: "Relational Database Architecture",
        desc: "Clean data modeling, migration discipline, and validation rules designed for integrity as volume grows."
      }
    ],
    capabilities: [
      "Role-based authentication and session security",
      "Structured RESTful APIs with clear schema validation",
      "PostgreSQL, MongoDB, and Redis data architecture",
      "Automated unit and integration testing for core flows",
      "Clean Git workflows and technical documentation",
      "Containerized deployment readiness"
    ],
    technologies: ["React", "TypeScript", "Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "Docker"],
    useCases: [
      {
        title: "SaaS Product MVPs & V2 Rebuilds",
        desc: "Helping founders launch focused first versions or stabilize early products for commercial growth."
      },
      {
        title: "Resource & Coordination Platforms",
        desc: "Platforms like LuxFleet B2B and StyleKart managing multi-role listings, matching, and status tracking."
      },
      {
        title: "Workflow & Clinic/Operations Portals",
        desc: "Centralized scheduling, intake, and reporting interfaces replacing fragmented manual tools."
      }
    ],
    relatedProjectSlugs: ["stylekart", "titan-gym", "b2b-fleet-rental-network"],
    faqs: [
      {
        q: "Do we own the source code of custom software you build?",
        a: "Yes. Upon milestone completion, you receive full ownership of the repository, database schemas, and technical documentation."
      },
      {
        q: "Can you start with a focused MVP before building the full platform?",
        a: "Yes. We frequently structure projects into an initial core release followed by prioritized feature phases."
      },
      {
        q: "Can you integrate with existing tools we already use?",
        a: "Yes. We build clean API connectors and webhooks for CRMs, payment processors, email services, and accounting tools."
      }
    ]
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Applications",
    category: "iOS & Android",
    iconName: "Smartphone",
    homeFeatured: true,
    seoTitle: "Mobile App Development Company | iOS, Android & React Native",
    metaDescription:
      "Cross-platform iOS and Android mobile application development using React Native and Flutter, paired with scalable APIs from SynXcloud Consultancy Services.",
    heroHeadline: "Reliable iOS and Android applications built for everyday usability",
    heroSubtitle:
      "We engineer cross-platform mobile apps with clean interfaces, dependable backend synchronization, and streamlined store deployment.",
    introduction:
      "Customers and field teams expect mobile applications to be fast, intuitive, and reliable even on variable mobile connections. We build unified iOS and Android apps backed by structured APIs so your product reaches users across platforms without doubling engineering cost.",
    problemsSolved: [
      "High maintenance overhead from duplicating logic across separate native codebases",
      "Sluggish web-view wrappers with poor touch responsiveness",
      "Broken session handling or lost user actions during unstable connectivity",
      "Complex App Store and Google Play compliance and release workflows"
    ],
    solutions: [
      {
        title: "Cross-Platform Mobile Engineering",
        desc: "React Native and Flutter applications delivering native-feeling navigation and consistent brand polish."
      },
      {
        title: "Shared Backend & Real-Time Sync",
        desc: "Secure token authentication, push notifications, and reliable API communication."
      },
      {
        title: "Device Feature Integration",
        desc: "Clean integration of camera, QR/barcode scanning, geolocation, and local storage."
      },
      {
        title: "Release & Store Preparation",
        desc: "Build signing, store metadata readiness, testing on real screen sizes, and post-launch updates."
      }
    ],
    capabilities: [
      "Unified iOS and Android codebase efficiency",
      "Clean state management and offline-aware caching",
      "Push notification and deep-link routing",
      "QR scanning, media capture, and location services",
      "API authentication and secure local credential storage",
      "Post-release OS compatibility maintenance"
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase", "PostgreSQL", "REST APIs"],
    useCases: [
      {
        title: "Retail & Self-Checkout Companion Apps",
        desc: "Mobile scan-and-pay workflows like our Cashierless Shop prototype reducing queue friction."
      },
      {
        title: "Booking & Customer Loyalty Apps",
        desc: "Mobile companions for hospitality, healthcare appointments, and service providers."
      },
      {
        title: "Field Operations & Delivery Tools",
        desc: "Lightweight task tracking, status updates, and photo confirmation for mobile teams."
      }
    ],
    relatedProjectSlugs: ["safe-alert", "tryimposter", "titan-gym"],
    faqs: [
      {
        q: "Why do you recommend React Native or Flutter for most business apps?",
        a: "Both frameworks deliver smooth mobile performance on iOS and Android from a single maintainable codebase, reducing initial build time and ongoing maintenance effort."
      },
      {
        q: "Can a mobile app share the same backend as our web platform?",
        a: "Yes. We design unified REST or GraphQL APIs so web and mobile clients stay synchronized."
      },
      {
        q: "Do you assist with Apple App Store and Google Play submission?",
        a: "Yes. We prepare production builds, configure signing, and support you through store review."
      }
    ]
  },
  {
    slug: "ai-automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    category: "Intelligent Workflows",
    iconName: "Bot",
    homeFeatured: true,
    seoTitle: "AI & Business Automation Consultancy | Workflow & LLM Integrations",
    metaDescription:
      "Practical AI integrations, knowledge search, document triage, and business process automation services engineered with human-in-the-loop reliability.",
    heroHeadline: "Practical AI integrations and workflow automation that save real hours",
    heroSubtitle:
      "We connect modern language models, document parsing, and rule-based automation directly into your existing tools with clear human oversight.",
    introduction:
      "Automation only creates value when it is dependable, auditable, and tailored to real bottlenecks. Rather than bolting on generic chat widgets, SynXcloud Consultancy Services analyzes where your team spends repetitive manual hours and builds grounded automation pipelines with validation and fallback safeguards.",
    problemsSolved: [
      "Manual copying of enquiry, invoice, or form data between email, CRM, and spreadsheets",
      "Slow initial triage of inbound support tickets and customer requests",
      "Difficulty finding accurate answers across scattered internal PDFs and guides",
      "Uncontrolled AI outputs lacking source grounding or review checkpoints"
    ],
    solutions: [
      {
        title: "Business Process & Webhook Automation",
        desc: "Event-driven pipelines connecting web forms, email workflows, databases, and team notifications."
      },
      {
        title: "Grounded Knowledge Search (RAG)",
        desc: "Retrieval systems answering team or customer questions strictly from your approved internal documentation."
      },
      {
        title: "Structured Document Triage",
        desc: "Automated extraction and classification of inbound forms, requests, and records with validation rules."
      },
      {
        title: "Conversational Support Workflows",
        desc: "Structured assistants that answer routine questions accurately and escalate complex queries cleanly to humans."
      }
    ],
    capabilities: [
      "API and webhook orchestration across business software",
      "Grounded retrieval with source citations and access controls",
      "Human-in-the-loop approval checkpoints for sensitive actions",
      "Usage logging and cost-conscious model routing",
      "Deterministic fallback when external AI services time out",
      "Rule-based automation when non-AI scripts are simpler and safer"
    ],
    technologies: ["Python", "FastAPI", "Node.js", "LLM APIs", "Vector Search", "PostgreSQL", "Webhooks"],
    useCases: [
      {
        title: "Lead Qualification & CRM Routing",
        desc: "Summarizing incoming project briefs, categorizing service intent, and alerting the right team lead."
      },
      {
        title: "Internal Policy & Knowledge Assistants",
        desc: "Enabling staff to query onboarding handbooks, product specs, or SOPs quickly."
      },
      {
        title: "Retail & Operations Automation",
        desc: "Automating inventory alerts, order confirmations, and smart checkout verification flows."
      }
    ],
    relatedProjectSlugs: ["tryimposter", "stylekart", "titan-gym"],
    faqs: [
      {
        q: "How do you reduce AI hallucinations in business workflows?",
        a: "We ground responses strictly in retrieved verified documents, enforce structured JSON outputs, and require human review before critical database or customer actions."
      },
      {
        q: "Do all automation projects require AI?",
        a: "No. Whenever standard API integrations and rule-based logic solve the problem faster and more reliably, we recommend those over AI."
      },
      {
        q: "Can you integrate automation with our existing software stack?",
        a: "Yes. We build clean middleware and webhook services around your existing databases, email tools, and CRMs."
      }
    ]
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce Development",
    category: "Online Commerce",
    iconName: "ShoppingBag",
    homeFeatured: true,
    seoTitle: "E-commerce Website Development & Custom Online Storefronts",
    metaDescription:
      "Fast, mobile-first custom e-commerce storefronts, catalog filtering, checkout workflows, and payment gateway integrations by SynXcloud Consultancy Services.",
    heroHeadline: "Streamlined online storefronts built for fast browsing and checkout",
    heroSubtitle:
      "We design and develop custom e-commerce platforms with crisp merchandising, intuitive filtering, and dependable payment integrations.",
    introduction:
      "Online shoppers abandon slow pages and confusing checkout flows within moments. SynXcloud Consultancy Services engineers fast, mobile-first storefronts and retail commerce systems that highlight your products clearly and make purchasing effortless.",
    problemsSolved: [
      "Cluttered storefront templates that bury product photography and key details",
      "Slow catalog filtering and multi-step checkouts causing drop-offs on mobile",
      "Manual order reconciliation between online sales and stock records",
      "Weak product URL structure limiting organic search visibility"
    ],
    solutions: [
      {
        title: "Custom Storefront Design & Merchandising",
        desc: "Clean product cards, responsive image galleries, variant selection, and intuitive category filters."
      },
      {
        title: "Cart & Payment Gateway Integration",
        desc: "Seamless cart state, shipping/tax summaries, and secure checkout via Stripe, Razorpay, or regional gateways."
      },
      {
        title: "Catalog & Order Administration",
        desc: "Structured dashboards for managing SKUs, stock counts, pricing updates, and order status."
      },
      {
        title: "Mobile Commerce Speed",
        desc: "Lightweight bundles, lazy-loaded media, and minimal layout shift for shoppers on cellular networks."
      }
    ],
    capabilities: [
      "Instant category, price, and attribute filtering",
      "Frictionless cart drawer and checkout flow",
      "Payment gateway webhooks and order confirmation emails",
      "Inventory and SKU management panels",
      "SEO-friendly product URLs and structured markup",
      "Self-checkout and omnichannel retail extensions"
    ],
    technologies: ["React", "Next.js", "Shopify", "WooCommerce", "WordPress", "Stripe / Razorpay", "PostgreSQL"],
    useCases: [
      {
        title: "Specialty Direct-to-Consumer Storefronts",
        desc: "Boutique retail experiences like Blossom Bazar focused on visual presentation and fast ordering."
      },
      {
        title: "B2B Wholesale & Multi-Vendor Portals",
        desc: "Tiered catalog pricing, bulk order forms, and supplier coordination dashboards."
      },
      {
        title: "Smart Self-Checkout Retail Systems",
        desc: "Scan-and-pay mobile checkout workflows like Cashierless Shop."
      }
    ],
    relatedProjectSlugs: ["secure-backup-lan", "stylekart", "b2b-fleet-rental-network"],
    faqs: [
      {
        q: "Can you build a custom storefront without generic theme bloat?",
        a: "Yes. Custom frontends load significantly faster and match your exact merchandising and checkout requirements."
      },
      {
        q: "Which payment providers can you integrate?",
        a: "We integrate Stripe, Razorpay, PayPal, and standard regional payment gateways depending on your target markets."
      },
      {
        q: "Will our team be able to manage products and orders easily?",
        a: "Yes. Every store includes a straightforward admin workflow or CMS connection for catalog and order updates."
      }
    ]
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "Product Design",
    iconName: "PenTool",
    homeFeatured: false,
    seoTitle: "UI/UX Design Services for Web Apps, SaaS & Mobile Products",
    metaDescription:
      "User-centered wireframing, design systems, and interface design for SaaS products, corporate websites, and mobile apps by SynXcloud Consultancy Services.",
    heroHeadline: "Interfaces designed for clarity, trust, and effortless navigation",
    heroSubtitle:
      "We turn complex product requirements into clear user flows, structured design systems, and accessible interfaces ready for engineering.",
    introduction:
      "Good design is not decoration—it is how users understand what your product does and complete tasks without friction. Our UI/UX process aligns user research, information architecture, typography, and component consistency before development begins.",
    problemsSolved: [
      "Complex dashboards and workflows that overwhelm first-time users",
      "Inconsistent typography, spacing, and button patterns across screens",
      "Low conversion rates caused by unclear hierarchy and visual noise",
      "Designs that look appealing in mockups but break across real responsive widths"
    ],
    solutions: [
      {
        title: "User Flows & Wireframing",
        desc: "Mapping core user journeys, edge cases, and empty/error states before visual styling."
      },
      {
        title: "Clean Design Systems",
        desc: "Consistent color tokens, typographic scales, spacing grids, and reusable UI components."
      },
      {
        title: "Responsive Web & Mobile UI",
        desc: "Interfaces crafted cleanly for desktop monitors, laptops, tablets, and mobile phones."
      },
      {
        title: "Accessibility & Readability Review",
        desc: "High-contrast color pairs, legible body copy, clear focus indicators, and logical form labels."
      }
    ],
    capabilities: [
      "Product discovery and user journey mapping",
      "Low- and high-fidelity interactive prototypes",
      "Consistent component tokens for React & Tailwind CSS",
      "Website redesigns focused on trust and clarity",
      "Usability audits for existing web and mobile applications"
    ],
    technologies: ["Figma", "Design Tokens", "Responsive Grids", "WCAG Accessibility", "Prototyping"],
    useCases: [
      {
        title: "SaaS & Internal Portal Redesigns",
        desc: "Simplifying dense operational screens into clear, scannable workspaces like MedXCare."
      },
      {
        title: "Corporate Website Art Direction",
        desc: "Establishing a restrained, credible digital identity for B2B service firms."
      },
      {
        title: "Consumer App User Journeys",
        desc: "Crafting intuitive mobile SOS workflows and seamless retail steps for apps like Safe Alert and StyleKart."
      }
    ],
    relatedProjectSlugs: ["titan-gym", "safe-alert", "stylekart"],
    faqs: [
      {
        q: "Can we engage SynXcloud Consultancy Services for UI/UX design before committing to full development?",
        a: "Yes. Many clients begin with a focused discovery and UI/UX design sprint to validate screens and user flows first."
      },
      {
        q: "Do your designs translate cleanly into code?",
        a: "Yes. Because our designers work directly alongside our frontend engineers, layouts respect real CSS grids, responsive breakpoints, and performance constraints."
      }
    ]
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps Solutions",
    shortTitle: "Cloud & DevOps",
    category: "Cloud Infrastructure",
    iconName: "Cloud",
    homeFeatured: true,
    seoTitle: "Cloud & DevOps Consulting Services | AWS, CI/CD & Infrastructure",
    metaDescription:
      "Cloud deployment architecture, Docker containerization, CI/CD automation, and reliable hosting management by SynXcloud Consultancy Services.",
    heroHeadline: "Dependable cloud infrastructure and automated deployment pipelines",
    heroSubtitle:
      "We help businesses deploy applications securely, automate build and release workflows, and keep production environments predictable and cost-aware.",
    introduction:
      "Reliable software depends on clean deployment and hosting practices. Whether you are moving an application off fragile shared hosting, containerizing services with Docker, or setting up automated CI/CD pipelines on AWS or managed cloud platforms, SynXcloud Consultancy Services builds practical infrastructure without unnecessary complexity.",
    problemsSolved: [
      "Manual FTP or ad-hoc server deployments that cause avoidable downtime",
      "Missing environment separation between staging and production",
      "Unmonitored servers, expired SSL certificates, or unclear backup routines",
      "Over-provisioned cloud resources inflating monthly infrastructure bills"
    ],
    solutions: [
      {
        title: "Cloud Architecture & Hosting Setup",
        desc: "Clean configuration of AWS, VPS, or edge-hosted environments with SSL, DNS, and firewall rules."
      },
      {
        title: "CI/CD Deployment Pipelines",
        desc: "Automated linting, build verification, and safe deployment workflows via GitHub Actions."
      },
      {
        title: "Containerization & Reverse Proxying",
        desc: "Reproducible Docker setups and Nginx routing for consistent behavior from local dev to production."
      },
      {
        title: "Monitoring, Logging & Backups",
        desc: "Uptime alerts, structured application logs, and automated database backup verification."
      }
    ],
    capabilities: [
      "AWS EC2, S3, RDS, and IAM least-privilege configuration",
      "Docker & Docker Compose application packaging",
      "GitHub Actions CI/CD build and deploy automation",
      "Cloudflare DNS, CDN caching, and TLS configuration",
      "Zero-downtime release planning and staging environments",
      "Right-sized resource planning for cost efficiency"
    ],
    technologies: ["AWS", "Docker", "GitHub Actions", "Nginx", "Linux", "Cloudflare", "Vercel"],
    useCases: [
      {
        title: "Startup Production Launch Setup",
        desc: "Taking a newly built web app or SaaS platform live with staging, SSL, and automated deploys."
      },
      {
        title: "Containerizing Legacy Web Applications",
        desc: "Wrapping existing Node.js or Python services in Docker for reliable portability."
      },
      {
        title: "Global Edge Hosting for Marketing & Commerce",
        desc: "Fast CDN delivery for international visitors across North America, Europe, and Asia-Pacific."
      }
    ],
    relatedProjectSlugs: ["stylekart", "b2b-fleet-rental-network", "safe-alert"],
    faqs: [
      {
        q: "Do you set up cloud accounts in our company's name?",
        a: "Yes. We always configure AWS, Cloudflare, and domain accounts under your organization's ownership."
      },
      {
        q: "Can you improve our deployment workflow without rebuilding our whole app?",
        a: "Yes. We can introduce automated CI/CD pipelines, staging environments, and cleaner hosting around your existing codebase."
      }
    ]
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Digital Growth",
    iconName: "Megaphone",
    homeFeatured: false,
    seoTitle: "Digital Marketing Services | Lead Generation & Campaign Landing Pages",
    metaDescription:
      "Data-informed digital marketing, conversion landing pages, and analytics tracking designed to generate qualified business enquiries.",
    heroHeadline: "Focused digital campaigns built around measurable enquiries",
    heroSubtitle:
      "We align targeted acquisition campaigns, fast landing pages, and clean analytics tracking so your marketing budget connects directly to business leads.",
    introduction:
      "Paid and organic campaigns underperform when visitors land on slow, unfocused pages with unclear messaging. SynXcloud Consultancy Services bridges marketing and web engineering—pairing targeted campaign strategy with high-clarity landing pages and accurate conversion tracking.",
    problemsSolved: [
      "Ad clicks sending visitors to generic homepages that fail to convert",
      "Unclear attribution making it hard to tell which campaigns produce real leads",
      "Inconsistent messaging between search ads, social posts, and website copy",
      "Slow landing pages reducing ad quality scores and raising cost per lead"
    ],
    solutions: [
      {
        title: "Dedicated Campaign Landing Pages",
        desc: "Purpose-built landing pages matched directly to audience intent and service offers."
      },
      {
        title: "Search & Paid Social Campaigns",
        desc: "Structured Google Ads and LinkedIn/Meta campaign setup targeting relevant commercial queries."
      },
      {
        title: "Conversion & Analytics Tracking",
        desc: "Clean GA4 event configuration tracking real form submissions and key user actions."
      },
      {
        title: "Conversion Rate Improvements",
        desc: "Iterative refinements to headlines, form friction, and page layout based on real user behavior."
      }
    ],
    capabilities: [
      "Campaign landing page design and engineering",
      "Google Analytics 4 and conversion event configuration",
      "Search and B2B social campaign management",
      "Clear monthly reporting on enquiries and traffic quality",
      "Alignment with technical SEO and brand messaging"
    ],
    technologies: ["Google Analytics 4", "Google Ads", "Meta & LinkedIn Ads", "Landing Page UX", "Conversion Tracking"],
    useCases: [
      {
        title: "B2B Service Lead Generation",
        desc: "Driving high-intent search visitors directly to dedicated service enquiry pages."
      },
      {
        title: "E-commerce Product Launches",
        desc: "Supporting seasonal or catalog promotions with fast product landing experiences."
      },
      {
        title: "Regional Market Entry Campaigns",
        desc: "Testing messaging and demand across target geographies with controlled budgets."
      }
    ],
    relatedProjectSlugs: ["secure-backup-lan", "stylekart", "b2b-fleet-rental-network"],
    faqs: [
      {
        q: "Do you guarantee specific ROI or overnight lead numbers?",
        a: "No responsible team guarantees ad auction outcomes. We focus on clean tracking, well-matched landing pages, and steady optimization based on real conversion data."
      },
      {
        q: "Can you audit our current landing pages before we run ads?",
        a: "Yes. Fixing page speed, messaging clarity, and form usability first prevents wasted ad spend."
      }
    ]
  },
  {
    slug: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO Services",
    category: "Search Visibility",
    iconName: "Search",
    homeFeatured: false,
    seoTitle: "Technical SEO & Search Engine Optimization Services",
    metaDescription:
      "Technical SEO audits, Core Web Vitals optimization, international site structure, and structured data implementation by SynXcloud Consultancy Services.",
    heroHeadline: "Technical SEO and content architecture built for sustainable search growth",
    heroSubtitle:
      "We fix crawlability bottlenecks, optimize Core Web Vitals, implement structured data, and organize pages around real buyer search intent.",
    introduction:
      "Long-term search visibility comes from helpful, well-structured pages backed by solid technical execution—not keyword stuffing or shortcuts. SynXcloud Consultancy Services combines frontend performance engineering with intentional keyword-to-URL architecture.",
    problemsSolved: [
      "Pages failing to rank or index properly due to missing canonicals, metadata, or crawl blockers",
      "Poor mobile Core Web Vitals hurting search experience and organic visibility",
      "Duplicate or thin pages competing against each other for the same topic",
      "Missing structured data (Organization, Service, FAQ, Article) in search results"
    ],
    solutions: [
      {
        title: "Technical SEO Engineering",
        desc: "Clean URLs, canonical tags, XML sitemaps, robots.txt hygiene, and proper status codes."
      },
      {
        title: "Core Web Vitals Optimization",
        desc: "Improving LCP, CLS, and INP through image sizing, lazy loading, font strategy, and code splitting."
      },
      {
        title: "On-Page & Semantic Structure",
        desc: "Unique titles, persuasive meta descriptions, logical H1–H3 hierarchy, and descriptive internal links."
      },
      {
        title: "Structured Data (JSON-LD)",
        desc: "Implementing eligible Organization, Service, Article, and BreadcrumbList schema markup."
      }
    ],
    capabilities: [
      "Full technical crawl and indexing audit",
      "Keyword-to-URL mapping by search intent",
      "Core Web Vitals and mobile usability improvements",
      "Schema.org JSON-LD implementation",
      "International SEO structure without duplicate doorway pages"
    ],
    technologies: ["Google Search Console", "Schema.org JSON-LD", "Core Web Vitals", "Lighthouse", "Semantic HTML"],
    useCases: [
      {
        title: "React & Modern Web App SEO Overhauls",
        desc: "Ensuring single-page applications expose unique per-route metadata, canonicals, and clean sitemaps."
      },
      {
        title: "B2B Service & Industry Architecture",
        desc: "Structuring dedicated service and sector landing pages aligned with buyer queries."
      },
      {
        title: "Site Migration Redirect Mapping",
        desc: "Preserving search equity when redesigning URLs or consolidating legacy pages."
      }
    ],
    relatedProjectSlugs: ["secure-backup-lan", "titan-gym", "stylekart"],
    faqs: [
      {
        q: "How is technical SEO different from basic keyword editing?",
        a: "Technical SEO addresses how search engines crawl, render, and evaluate your site's speed, metadata, canonical structure, and schema—often unlocking visibility that copy edits alone cannot."
      },
      {
        q: "Do you avoid spammy link schemes and keyword stuffing?",
        a: "Yes. We adhere strictly to search engine guidelines focused on useful, authentic content and clean technical engineering."
      }
    ]
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Support",
    shortTitle: "Website Maintenance",
    category: "Reliability & Care",
    iconName: "ShieldCheck",
    homeFeatured: false,
    seoTitle: "Website Maintenance, Security Updates & Technical Support Services",
    metaDescription:
      "Ongoing website maintenance, dependency updates, uptime monitoring, bug fixes, and technical support from SynXcloud Consultancy Services.",
    heroHeadline: "Ongoing technical care to keep your website fast, secure, and dependable",
    heroSubtitle:
      "We handle routine updates, security patches, uptime monitoring, backups, and feature refinements so your internal team stays focused on the business.",
    introduction:
      "Every live website or web application evolves over time—frameworks release security updates, third-party APIs change, and your business needs new pages or adjustments. SynXcloud Consultancy Services provides structured post-launch maintenance so small issues never turn into unexpected outages.",
    problemsSolved: [
      "Websites neglected after launch until forms break or dependencies become vulnerable",
      "Slow turnaround when urgent layout bugs or content updates are needed",
      "Lack of verified backups or staging checks before applying updates",
      "Difficulty diagnosing hosting, DNS, SSL, or email delivery failures"
    ],
    solutions: [
      {
        title: "Routine Dependency & Security Updates",
        desc: "Scheduled package reviews, vulnerability patching, and compatibility verification in staging."
      },
      {
        title: "Uptime, Form & Error Monitoring",
        desc: "Regular checks on SSL certificates, form submissions, broken links, and production logs."
      },
      {
        title: "Content & UI Refinements",
        desc: "Fast execution of new landing sections, copy updates, visual refreshes, and conversion tweaks."
      },
      {
        title: "Backup & Recovery Readiness",
        desc: "Clean version control and hosting backup verification so changes are always reversible."
      }
    ],
    capabilities: [
      "Monthly or quarterly health and dependency audits",
      "Bug diagnosis and cross-browser layout fixes",
      "Hosting, SSL, and DNS configuration support",
      "Performance and Core Web Vitals regression checks",
      "Predictable support hours without rigid long-term lock-ins"
    ],
    technologies: ["Git / GitHub", "React / Node.js", "AWS / Vercel", "Cloudflare", "Lighthouse"],
    useCases: [
      {
        title: "Growing Corporate & E-commerce Sites",
        desc: "Keeping product pages, forms, and checkout integrations smooth year-round."
      },
      {
        title: "Post-Launch Support for Custom Web Apps",
        desc: "Providing reliable L2/L3 engineering support after initial product handover."
      }
    ],
    relatedProjectSlugs: ["b2b-fleet-rental-network", "titan-gym", "stylekart"],
    faqs: [
      {
        q: "Can you maintain a website built by another developer or agency?",
        a: "Yes. We begin with a brief technical audit of the repository and hosting environment before onboarding ongoing maintenance."
      },
      {
        q: "Do we need a multi-year contract?",
        a: "No. We offer flexible monthly support retainers or scoped maintenance blocks based on your needs."
      }
    ]
  }
];
