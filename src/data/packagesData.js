// Project Packages & Ongoing Maintenance Plans
// Scope-driven tiers with transparent deliverables (configurable priceLabel values, zero fabricated claims).

export const projectPackages = [
  {
    id: "starter-website",
    name: "Business Presence Website",
    badge: "Startups & Small Businesses",
    highlighted: false,
    priceLabel: "Scope-Based Quote",
    cadence: "One-time milestone build",
    summary:
      "A clean, mobile-first corporate website built to establish credibility and capture client enquiries.",
    features: [
      "Custom responsive UI across desktop, tablet & mobile",
      "Up to 6 core pages (Home, Services, About, Work, Contact, Legal)",
      "Validated enquiry form connected to business email",
      "On-page technical SEO, Open Graph & XML sitemap",
      "Production cloud deployment, SSL & domain setup"
    ],
    serviceSlug: "web-development",
    ctaLabel: "Request Website Quote"
  },
  {
    id: "growth-web-ecommerce",
    name: "Growth Platform / E-Commerce",
    badge: "Most Popular",
    highlighted: true,
    priceLabel: "Scope-Based Quote",
    cadence: "Milestone delivery + launch QA",
    summary:
      "Tailored multi-page web platform, WordPress/Shopify storefront, or custom e-commerce build designed for conversion.",
    features: [
      "Custom React/Next.js or WordPress / WooCommerce / Shopify build",
      "Product catalog filtering, cart & payment gateway integration",
      "CMS or admin panel for managing pages, products & orders",
      "Core Web Vitals optimization & structured Schema.org markup",
      "Analytics & conversion tracking (GA4 & Search Console)"
    ],
    serviceSlug: "ecommerce-development",
    ctaLabel: "Discuss Growth Package"
  },
  {
    id: "custom-software-mvp",
    name: "Custom Software & MVP Build",
    badge: "SaaS & Automation",
    highlighted: false,
    priceLabel: "Tailored Proposal",
    cadence: "Iterative sprint milestones",
    summary:
      "End-to-end custom web applications, mobile apps, APIs, or AI workflow automation engineered around your operations.",
    features: [
      "Discovery, system architecture & UI/UX wireframing",
      "Custom frontend, backend API & relational database setup",
      "Role-based access control & third-party integrations",
      "Optional mobile app (React Native / Flutter) or AI workflows",
      "100% source code ownership & technical handover documentation"
    ],
    serviceSlug: "custom-software-development",
    ctaLabel: "Scope Custom Software"
  }
];

export const maintenancePackages = [
  {
    id: "essential-care",
    name: "Essential Website Care",
    badge: "Core Reliability",
    highlighted: false,
    priceLabel: "Monthly Retainer",
    cadence: "Ongoing monthly support",
    summary:
      "Routine technical upkeep for business websites that need steady security patches, backups, and minor updates.",
    features: [
      "Monthly dependency, CMS & security patch checks",
      "Uptime, SSL certificate & contact form verification",
      "Scheduled codebase & hosting backup checks",
      "Up to small monthly text, image & link updates",
      "Email support channel during business hours"
    ],
    serviceSlug: "website-maintenance",
    ctaLabel: "Enquire About Essential Care"
  },
  {
    id: "growth-seo-care",
    name: "Growth, SEO & Performance Care",
    badge: "Recommended",
    highlighted: true,
    priceLabel: "Monthly Retainer",
    cadence: "Monthly updates + optimization",
    summary:
      "Combined technical maintenance, Core Web Vitals tuning, and continuous SEO & landing page enhancements.",
    features: [
      "Everything in Essential Website Care",
      "New landing section & UI refinement hours each month",
      "Technical SEO & Search Console indexing monitoring",
      "Core Web Vitals & asset optimization reviews",
      "Priority troubleshooting & staging checks before release"
    ],
    serviceSlug: "search-engine-optimization",
    ctaLabel: "Choose Growth & SEO Care"
  },
  {
    id: "cloud-app-support",
    name: "Managed Cloud & App Support",
    badge: "Custom Apps & SaaS",
    highlighted: false,
    priceLabel: "Tailored Retainer",
    cadence: "Dedicated engineering care",
    summary:
      "Ongoing backend, API, Docker/AWS hosting, and feature iteration support for active web and mobile applications.",
    features: [
      "Cloud infrastructure, Docker & CI/CD pipeline maintenance",
      "Database health checks, logs & error monitoring",
      "API integration updates & bug resolution",
      "Allocated monthly engineering hours for new features",
      "Direct collaboration with our engineering team"
    ],
    serviceSlug: "cloud-devops",
    ctaLabel: "Request App Support Plan"
  }
];

export const packagesFaqs = [
  {
    q: "Why do packages show scope-based quotes instead of fixed universal prices?",
    a: "A 5-page company website, a multi-category e-commerce store, and a custom SaaS portal require very different engineering hours. Listing scope-based tiers ensures you only pay for the features and complexity your business actually needs."
  },
  {
    q: "Can we combine a build package with a monthly maintenance plan?",
    a: "Yes. Most clients start with one of our Project Packages for initial design and launch, then transition smoothly into Essential Care, Growth & SEO Care, or Managed Cloud Support afterward."
  },
  {
    q: "Are maintenance plans locked into long-term annual contracts?",
    a: "No. Maintenance retainers operate flexibly without rigid multi-year lock-ins, so you can adjust support levels as your internal team or product roadmap evolves."
  },
  {
    q: "Can you maintain a WordPress or custom website built elsewhere?",
    a: "Yes. After a brief technical review of your existing repository or WordPress installation and hosting setup, we can onboard it into any maintenance plan."
  }
];
