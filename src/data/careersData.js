// Careers data for SynXcloud Consultancy Services
// Includes engineering, design, SEO, Business Development (BDE), Telecalling, and internship tracks.

export const roleDepartments = [
  "All",
  "Business & Sales",
  "Engineering & Cloud",
  "Design & Growth",
  "Internships"
];

export const culturePillars = [
  {
    title: "Direct Ownership",
    description:
      "Work directly with our founders across engineering, design, and client growth without unnecessary management layers."
  },
  {
    title: "Remote-Friendly Collaboration",
    description:
      "Rooted in West Bengal, India, we collaborate remotely with structured daily check-ins, clear targets, and respectful flexibility."
  },
  {
    title: "Quality Over Shortcuts",
    description:
      "Whether shipping clean production code or qualifying client needs on a call, we value honesty, clarity, and preparation."
  },
  {
    title: "Domestic & Global Exposure",
    description:
      "Gain real experience across web platforms, custom software, e-commerce, AI workflows, and B2B client partnerships worldwide."
  }
];

export const roleTracks = [
  {
    id: "business-development-executive",
    title: "Business Development Executive (BDE)",
    department: "Business & Sales",
    type: "Full-Time / Performance Track",
    location: "Remote / West Bengal & India",
    status: "Actively Hiring",
    isBusinessTrack: true,
    summary:
      "Identify new B2B project opportunities, conduct outbound LinkedIn/email/WhatsApp outreach, qualify website and software leads, and coordinate discovery calls with founders.",
    skills: [
      "B2B Lead Generation",
      "Client Pitching",
      "LinkedIn & Email Outreach",
      "Requirement Qualification",
      "Proposal Follow-up",
      "English & Hindi / Bengali"
    ]
  },
  {
    id: "telecaller-client-outreach",
    title: "Telecaller & Client Outreach Executive",
    department: "Business & Sales",
    type: "Full-Time / Part-Time",
    location: "Remote / West Bengal, India",
    status: "Actively Hiring",
    isBusinessTrack: true,
    summary:
      "Handle outbound and inbound discovery calls with prospective business owners, explain SynXcloud Consultancy Services web/app/SEO packages clearly, update call logs, and book consultation slots.",
    skills: [
      "Outbound & Inbound Calling",
      "Lead Qualification",
      "Appointment Setting",
      "CRM / Sheet Tracking",
      "Polite Communication",
      "Bengali, Hindi & English"
    ]
  },
  {
    id: "fullstack-developer",
    title: "Full-Stack Web Developer (React / Node.js)",
    department: "Engineering & Cloud",
    type: "Full-Time / Project Track",
    location: "Remote (West Bengal / India)",
    status: "Accepting Applications",
    isBusinessTrack: false,
    summary:
      "Build responsive frontends in React/Next.js and dependable REST APIs in Node.js or Python with PostgreSQL and MongoDB.",
    skills: ["React", "TypeScript / JavaScript", "Tailwind CSS", "Node.js", "PostgreSQL / MongoDB", "Git"]
  },
  {
    id: "cloud-automation-engineer",
    title: "Cloud, DevOps & AI Automation Engineer",
    department: "Engineering & Cloud",
    type: "Project / Full-Time Track",
    location: "Remote (India)",
    status: "Accepting Applications",
    isBusinessTrack: false,
    summary:
      "Configure Docker deployments, CI/CD pipelines, AWS/Cloudflare hosting, and practical LLM/webhook workflow automations.",
    skills: ["AWS", "Docker", "GitHub Actions", "Python / FastAPI", "Linux & Nginx"]
  },
  {
    id: "mobile-developer",
    title: "Mobile App Developer (React Native / Flutter)",
    department: "Engineering & Cloud",
    type: "Project / Contract Track",
    location: "Remote (India)",
    status: "Accepting Applications",
    isBusinessTrack: false,
    summary:
      "Develop cross-platform iOS and Android applications connected cleanly to backend APIs with smooth offline-aware UX.",
    skills: ["React Native or Flutter", "TypeScript / Dart", "REST APIs", "App Store / Play Store Builds"]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX & Product Designer",
    department: "Design & Growth",
    type: "Project / Full-Time Track",
    location: "Remote (India)",
    status: "Accepting Applications",
    isBusinessTrack: false,
    summary:
      "Design clean wireframes, responsive design systems, and readable interfaces for B2B websites, SaaS dashboards, and mobile products.",
    skills: ["Figma", "Design Systems", "Wireframing", "Responsive Web Design", "Accessibility"]
  },
  {
    id: "seo-growth-specialist",
    title: "Technical SEO & Digital Growth Specialist",
    department: "Design & Growth",
    type: "Part-Time / Full-Time Track",
    location: "Remote (India)",
    status: "Accepting Applications",
    isBusinessTrack: false,
    summary:
      "Support search-intent research, on-page SEO audits, Google Search Console monitoring, GA4 tracking, and campaign landing pages.",
    skills: ["Technical SEO", "Google Search Console", "GA4", "Content Architecture", "Performance Marketing"]
  },
  {
    id: "general-internship",
    title: "Engineering, Design & BDE Internships / Talent Pool",
    department: "Internships",
    type: "Internship / General Application",
    location: "Remote (West Bengal / India)",
    status: "Open Year-Round",
    isBusinessTrack: false,
    summary:
      "Motivated students, fresh graduates, and builders across software development, UI design, SEO, or B2B outreach looking for hands-on client project exposure.",
    skills: ["Portfolio, GitHub or Outreach Skills", "Communication Readiness", "Eagerness to Learn"]
  }
];

export const hiringSteps = [
  {
    step: "01",
    title: "Application Review",
    timing: "Founder-screened",
    description:
      "We carefully review your profile, work samples, GitHub repositories, or communication experience without automated filtering."
  },
  {
    step: "02",
    title: "Introductory Conversation",
    timing: "20–30 min call",
    description:
      "A focused call to understand your background, strengths, language skills, and preferred working arrangement."
  },
  {
    step: "03",
    title: "Practical Role Walkthrough",
    timing: "Role-matched",
    description:
      "For tech/design tracks we discuss a real build or project; for BDE/Telecaller tracks we run a realistic client call or pitch walkthrough."
  },
  {
    step: "04",
    title: "Clear Onboarding",
    timing: "Direct start",
    description:
      "Transparent role expectations, agreed compensation or incentive structure, tool onboarding, and direct collaboration with leadership."
  }
];
