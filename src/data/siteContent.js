// Global brand identity, verified company facts, positioning, and core homepage sections

export const brandConfig = {
  companyName: "SynXcloud Consultancy Services",
  shortName: "SynXcloud",
  positioningTagline: "Your Technology Partner for Digital Transformation and Business Growth.",
  description:
    "SynXcloud Consultancy Services is a software development and digital transformation consultancy operating from West Bengal, India, partnering remotely with startups, SMEs, and established businesses worldwide.",
  website: "https://synxcloud.in",
  logo: "/synxcloud-logo.png",
  logoIcon: "/synxcloud-icon.png",
  logoFull: "/synxcloud-logo-og.png",
  contact: {
    email: "info@synxcloud.in",
    phone: "+91 9932840217",
    whatsappClean: "919932840217",
    whatsappUrl:
      "https://wa.me/919932840217?text=Hello%20SynXcloud%20Consultancy%20Services%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    location: "West Bengal, India",
    globalReach: "Serving businesses worldwide through remote development partnerships.",
    responseExpectation:
      "We review every enquiry carefully and typically reply within one business day."
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/synxcloud.in/",
    facebook: "https://www.facebook.com/SynXcloudConsultancyServices/",
    instagram: "https://www.instagram.com/synxcloud_consultancy_services/",
    google: "https://g.page/r/CRSfP5UI0vJrEBM/review",
    googleReview: "https://g.page/r/CRSfP5UI0vJrEBM/review"
  },
  team: [
    {
      name: "Karan Purkait",
      role: "Founder & CEO",
      bio: "Software engineer and system designer focused on building reliable web applications, cloud-ready architectures, and practical digital products.",
      image: "/karan_purkait.jpg",
      imagePosition: "object-[50%_20%]",
      linkedin: "https://www.linkedin.com/in/karan-purkait/"
    },
    {
      name: "Shuvadeep Mondal",
      role: "Co-Founder & COO",
      bio: "Operations lead overseeing project workflows, milestone delivery, and structured communication with domestic and international clients.",
      image: "/shuvadeep_mondal.jpg",
      imagePosition: "object-center",
      linkedin: "https://www.linkedin.com/in/shuvadeepmondal/"
    },
    {
      name: "Puskar Roy",
      role: "Co-Founder & CTO",
      bio: "Full-stack engineer and cloud developer specializing in backend systems, deployment pipelines, and long-term application reliability.",
      image: "/puskar_roy.jpg",
      imagePosition: "object-[50%_20%]",
      linkedin: "https://www.linkedin.com/in/puskar-roy/"
    }
  ]
};

export const whyChooseItems = [
  {
    title: "Built around operational requirements",
    description:
      "Every engagement begins with understanding your workflows, users, and constraints rather than forcing your business into rigid templates."
  },
  {
    title: "Maintainable, scalable engineering",
    description:
      "We write modular, well-documented code and structured APIs so your platform can evolve cleanly without costly rewrites."
  },
  {
    title: "Direct, responsive communication",
    description:
      "You collaborate directly with the engineers and designers building your product, supported by clear sprint demos and written updates."
  },
  {
    title: "Performance, SEO & accessibility focus",
    description:
      "Fast load times, responsive mobile layouts, semantic HTML, and search-ready structure are built in from the first sprint."
  },
  {
    title: "Reliable post-launch technical care",
    description:
      "We remain available beyond launch for cloud administration, dependency updates, monitoring, and iterative product improvements."
  }
];

export const technologyCapabilities = [
  {
    group: "Frontend & Web Platforms",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "HTML5 / CSS3"]
  },
  {
    group: "CMS & No-Code Platforms",
    items: ["WordPress", "WooCommerce", "Shopify", "Webflow", "Strapi / Headless CMS"]
  },
  {
    group: "E-commerce & Payments",
    items: ["Custom Storefronts", "Stripe", "Razorpay", "PayPal", "UPI & Checkout Flows"]
  },
  {
    group: "Backend & APIs",
    items: ["Node.js", "Express", "Python", "FastAPI", "PHP / Laravel", "REST APIs", "GraphQL"]
  },
  {
    group: "Mobile Development",
    items: ["React Native", "Flutter", "iOS & Android", "Firebase", "Push Notifications"]
  },
  {
    group: "Databases & Storage",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Redis", "Prisma"]
  },
  {
    group: "AI & Workflow Automation",
    items: ["LLM API Integrations", "RAG Knowledge Search", "Document Parsing", "n8n / Zapier", "Webhook Pipelines"]
  },
  {
    group: "Cloud, DevOps & Hosting",
    items: ["AWS", "Docker", "Kubernetes", "Nginx", "Vercel", "Cloudflare", "GitHub Actions"]
  },
  {
    group: "UI/UX, Analytics & SEO",
    items: ["Figma", "Design Systems", "Google Analytics 4", "Search Console", "Core Web Vitals", "Schema.org"]
  }
];

export const developmentProcess = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We align on business objectives, user workflows, technical constraints, and existing tools before recommending an architecture."
  },
  {
    step: "02",
    title: "Planning",
    description:
      "We map out deliverables, technical stack, integration boundaries, and realistic milestone schedules with transparent pricing."
  },
  {
    step: "03",
    title: "UI/UX Design",
    description:
      "We craft wireframes and crisp interface systems focused on readability, visual hierarchy, and smooth mobile-to-desktop ergonomics."
  },
  {
    step: "04",
    title: "Development",
    description:
      "Frontend, backend, database models, and third-party APIs are built in structured milestones with regular review checkpoints."
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    description:
      "Every release undergoes cross-device responsiveness, form validation, accessibility, performance, and security checks."
  },
  {
    step: "06",
    title: "Deployment & Support",
    description:
      "We handle cloud setup, DNS/SSL configuration, search indexing basics, and ongoing technical maintenance."
  }
];

export const globalMarketsSummary = [
  { name: "United States", slug: "usa", region: "North America" },
  { name: "United Kingdom", slug: "uk", region: "Europe" },
  { name: "Canada", slug: "canada", region: "North America" },
  { name: "Australia", slug: "australia", region: "Asia-Pacific" },
  { name: "United Arab Emirates", slug: "uae", region: "Middle East" },
  { name: "India", slug: "india", region: "Domestic Hub" }
];

export const approachPrinciples = [
  {
    title: "Clarity before implementation",
    description:
      "We clarify scope, user journeys, and technical tradeoffs upfront so milestones remain predictable."
  },
  {
    title: "Full client code ownership",
    description:
      "You retain complete ownership of your source code, repositories, domains, and cloud infrastructure."
  },
  {
    title: "Right-sized technology choices",
    description:
      "We select proven, maintainable frameworks suited to your goals and budget rather than chasing hype."
  },
  {
    title: "Consistent global collaboration",
    description:
      "From West Bengal, India, we structure overlapping call windows and clear asynchronous updates across time zones."
  }
];

export const homeFaqs = [
  {
    q: "What services does SynXcloud Consultancy Services provide?",
    a: "We provide custom web development, bespoke software and SaaS engineering, mobile application development, AI and workflow automation, e-commerce development, UI/UX design, cloud and DevOps infrastructure, digital marketing, technical SEO, and ongoing website maintenance."
  },
  {
    q: "Do you work with international clients outside India?",
    a: "Yes. While our engineering team operates from West Bengal, India, we partner remotely with startups, SMEs, and established organizations across the United States, United Kingdom, Canada, Australia, the UAE, Singapore, Germany, and beyond."
  },
  {
    q: "How do you manage communication across different time zones?",
    a: "We establish dedicated overlap windows for live discovery and sprint review calls alongside structured written updates, shared repositories, and clear milestone tracking so remote collaboration stays predictable."
  },
  {
    q: "How can we start a new project or request a quotation?",
    a: "Submit your project brief on our Contact page or write to info@synxcloud.in. We will review your requirements, schedule an initial discovery call, and provide a tailored scope and estimate."
  },
  {
    q: "Who owns the source code and intellectual property?",
    a: "You retain 100% ownership of all custom source code, design assets, and documentation produced for your project."
  },
  {
    q: "Do you provide ongoing maintenance and cloud support after launch?",
    a: "Yes. We offer ongoing technical support, dependency and security updates, cloud hosting management, and iterative feature enhancements after launch."
  }
];

export const servicesHubFaqs = [
  {
    q: "How do we know which service or engagement model fits our project best?",
    a: "Share your business goals and timeline during a discovery call. We recommend the right technical approach—whether that is a fast WordPress or Shopify launch, a bespoke web platform, a SaaS MVP, or ongoing cloud maintenance."
  },
  {
    q: "Can we combine multiple services such as UI/UX design, web development, and SEO?",
    a: "Yes. Most client projects combine discovery, UI/UX prototyping, full-stack engineering, technical SEO structure, and post-launch maintenance under a unified roadmap."
  },
  {
    q: "What technologies do you specialize in across web, mobile, and cloud?",
    a: "We deliver solutions across React, Next.js, TypeScript, Node.js, Python/FastAPI, React Native, WordPress, Shopify, WooCommerce, PostgreSQL, Docker, AWS, and modern AI workflow integrations."
  },
  {
    q: "Do we receive full ownership of code, repositories, and cloud infrastructure?",
    a: "Yes. Clients retain 100% ownership of source code, Git repositories, cloud accounts, and design deliverables throughout the engagement and after launch."
  }
];

export const globalDeliveryFaqs = [
  {
    q: "How does remote engineering collaboration work from West Bengal, India?",
    a: "We work directly with founders and product teams worldwide through structured sprint reviews, GitHub repositories, shared milestone boards, and dedicated communication overlap windows."
  },
  {
    q: "How do you accommodate US, UK, Canadian, Australian, and UAE time zones?",
    a: "We schedule overlapping morning or evening call windows suited to your region alongside clear asynchronous documentation so progress never stalls between time zones."
  },
  {
    q: "How are milestones, payments, and legal agreements structured for international clients?",
    a: "Every engagement is backed by a clearly defined statement of work, milestone-based invoicing in USD/GBP/EUR/INR, NDA protection, and full client IP ownership."
  },
  {
    q: "Can you join our existing Slack, Jira, or GitHub workflow?",
    a: "Yes. We integrate cleanly into your internal communication channels, version control workflows, and CI/CD pipelines or provide dedicated channels managed by our team."
  }
];
